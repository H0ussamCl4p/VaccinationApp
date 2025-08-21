import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  Chip,
  Box,
  // Using Box for layout instead of Grid to avoid version mismatch issues
  Grow,
  Collapse,
} from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import CancelIcon from "@mui/icons-material/Cancel";
import { patientsApiService } from "../patients/api/patientsApiService";
import { useCatalog } from "../patients/api/useCatalog";
import { apiFetch } from "@/utils/apiFetch";

interface Vaccination {
  id: string | number;
  vaccineName?: string;
  vaccine?: { name?: string } | string;
  name?: string;
  doseNumber?: number;
  dose?: number;
  status?: string;
  state?: string;
  scheduledDate?: string;
  scheduled_at?: string;
  date?: string;
  createdAt?: string;
  administeredDate?: string;
  administered_at?: string;
  givenDate?: string;
}

export default function VaccinePatientAppView() {
  // Search / patient
  const [query, setQuery] = useState("");
  const [patient, setPatient] = useState<any>(null);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  // Assignment form
  const [vaccineName, setVaccineName] = useState("");
  const [centerId, setCenterId] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [notes, setNotes] = useState("");
  const [assigning, setAssigning] = useState(false);
  const [assignMessage, setAssignMessage] = useState<string | null>(null);
  const [assignError, setAssignError] = useState<string | null>(null);

  // Vaccinations list
  const [vaccinations, setVaccinations] = useState<Vaccination[]>([]);
  const [vaccinationsLoading, setVaccinationsLoading] = useState(false);
  const [vaccinationsError, setVaccinationsError] = useState("");

  // Status dialog
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [statusDialogMode, setStatusDialogMode] = useState<
    "DONE" | "CANCELLED" | null
  >(null);
  const [statusDialogVaccination, setStatusDialogVaccination] =
    useState<Vaccination | null>(null);
  const [administeredDateInput, setAdministeredDateInput] = useState("");
  const [notesInput, setNotesInput] = useState("");
  const [statusSubmitting, setStatusSubmitting] = useState(false);

  // Catalog data
  const { vaccines, centers } = useCatalog();

  const handleSearch = async () => {
    if (!query) return;
    setSearching(true);
    setSearchError("");
    setPatient(null);
    setVaccinations([]);
    setVaccinationsError("");
    try {
      let list: any[] = [];
      try {
        const result = await patientsApiService.list({ q: query });
        list = Array.isArray(result) ? result : result?.content || [];
      } catch (primaryErr: any) {
        // Fallback to direct endpoint using apiFetch for diagnostic clarity
        try {
          const res = await apiFetch(
            `/api/patients?q=${encodeURIComponent(query)}`
          );
          const data = await res.json();
          list = Array.isArray(data) ? data : data?.content || [];
        } catch (fallbackErr: any) {
          // Provide richer error info
          const status = fallbackErr?.message?.match(/HTTP (\d+)/)?.[1];
          setSearchError(
            status ? `Search failed (HTTP ${status})` : "Search failed"
          );
          // eslint-disable-next-line no-console
          console.error(
            "[vaccine-patient] search error",
            primaryErr,
            fallbackErr
          );
          return;
        }
        // eslint-disable-next-line no-console
        console.warn(
          "[vaccine-patient] primary patient search failed, used fallback"
        );
      }
      if (list.length === 0) setSearchError("No patient found");
      else setPatient(list[0]);
    } catch (e: any) {
      const status = e?.message?.match(/HTTP (\d+)/)?.[1];
      setSearchError(
        status ? `Search failed (HTTP ${status})` : "Search failed"
      );
      // eslint-disable-next-line no-console
      console.error("[vaccine-patient] unhandled search error", e);
    } finally {
      setSearching(false);
    }
  };

  const handleAssign = async () => {
    if (!patient?.id || !vaccineName || !centerId || !scheduledDate) return;
    setAssigning(true);
    setAssignError(null);
    setAssignMessage(null);
    try {
      const vaccine = vaccines.find((v) => v.name === vaccineName);
      if (!vaccine) throw new Error("Vaccine not found");
      const payload = {
        vaccineId: vaccine.id,
        centerId: Number(centerId),
        doseNumber: 1,
        scheduledDate,
        notes: notes || undefined,
      };
      await apiFetch(`/api/patients/${patient.id}/assign`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setAssignMessage("Vaccine assigned");
      setVaccineName("");
      setCenterId("");
      setScheduledDate("");
      setNotes("");
      await loadVaccinations(patient.id);
    } catch (e) {
      setAssignError("Assignment failed");
    } finally {
      setAssigning(false);
    }
  };

  const loadVaccinations = async (patientId: string | number) => {
    setVaccinationsLoading(true);
    setVaccinationsError("");
    try {
      const res = await apiFetch(`/api/patients/${patientId}/vaccinations`);
      const data = await res.json();
      const list: Vaccination[] = Array.isArray(data)
        ? data
        : data?.content || [];
      setVaccinations(list);
    } catch (e) {
      setVaccinationsError("Failed to load vaccinations");
    } finally {
      setVaccinationsLoading(false);
    }
  };

  useEffect(() => {
    if (patient?.id) {
      loadVaccinations(patient.id);
    }
  }, [patient?.id]);

  const openStatusDialog = (v: Vaccination, mode: "DONE" | "CANCELLED") => {
    setStatusDialogVaccination(v);
    setStatusDialogMode(mode);
    setAdministeredDateInput(
      mode === "DONE" ? new Date().toISOString().slice(0, 10) : ""
    );
    setNotesInput("");
    setStatusDialogOpen(true);
  };

  const submitStatusUpdate = async () => {
    if (!statusDialogMode || !statusDialogVaccination?.id) return;
    setStatusSubmitting(true);
    try {
      const id = statusDialogVaccination.id;
      const body: any = {
        status: statusDialogMode,
        notes: notesInput || undefined,
      };
      if (statusDialogMode === "DONE")
        body.administeredDate = administeredDateInput;
      await apiFetch(`/api/vaccinations/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      setStatusDialogOpen(false);
      if (patient?.id) await loadVaccinations(patient.id);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error("Failed to update vaccination status", e);
    } finally {
      setStatusSubmitting(false);
    }
  };

  const statusConfig = (status: string | undefined) => {
    const s = (status || "").toUpperCase();
    switch (s) {
      case "DONE":
        return { color: "success", label: "Done" } as const;
      case "CANCELLED":
        return { color: "error", label: "Cancelled" } as const;
      case "SCHEDULED":
      case "PENDING":
        return { color: "info", label: "Scheduled" } as const;
      default:
        return { color: "default", label: s || "N/A" } as const;
    }
  };

  const formatDate = (d?: string) =>
    d ? new Date(d).toLocaleDateString() : "—";

  return (
    <Box className="max-w-4xl mx-auto mt-16 px-12 pb-40">
      <Paper
        elevation={3}
        sx={{
          p: 3,
          mb: 3,
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 60%)`,
          color: "primary.contrastText",
          borderRadius: 3,
        }}
      >
        <Typography variant="h5" fontWeight={600} gutterBottom>
          Vaccine Patient Management
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.85 }}>
          Search a patient, assign a vaccination, and track status updates.
        </Typography>
      </Paper>

      <Paper className="p-16" elevation={2} sx={{ borderRadius: 3, mb: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          1. Search Patient
        </Typography>
        <Stack direction="row" spacing={2} className="mb-16">
          <TextField
            label="CIN, Passport, or Email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            fullWidth
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
          <Button
            variant="contained"
            disabled={!query || searching}
            onClick={handleSearch}
          >
            Search
          </Button>
        </Stack>
        {searchError && (
          <Typography color="error.main" className="mb-12" variant="body2">
            {searchError}
          </Typography>
        )}
      </Paper>

      {patient && (
        <Paper
          className="p-20 mb-24"
          variant="outlined"
          sx={{
            borderRadius: 3,
            position: "relative",
            background: (theme) =>
              theme.palette.mode === "light"
                ? "linear-gradient(135deg,#e3f2fd 0%, #ffffff 85%)"
                : "linear-gradient(135deg,#1e2936 0%, #243240 85%)",
            border: (theme) => `1px solid ${theme.palette.divider}`,
            boxShadow: (theme) => theme.shadows[1],
            "& b": { color: (theme) => theme.palette.text.primary },
            "& .section-heading": { fontWeight: 600, letterSpacing: 0.25 },
            "& .vaccinations-header": { color: "text.primary" },
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            2. Patient Details & Vaccinations
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            sx={{ position: "absolute", top: 12, right: 12 }}
          >
            <Button
              size="small"
              variant="outlined"
              onClick={async () => {
                if (!patient?.id) return;
                try {
                  const res = await apiFetch(
                    `/api/reports/patients/${patient.id}.pdf`,
                    { method: "GET" }
                  );
                  const blob = await res.clone().blob();
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `patient-${patient.id}.pdf`;
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  setTimeout(() => URL.revokeObjectURL(url), 4000);
                } catch (e) {
                  // eslint-disable-next-line no-console
                  console.error("Failed to download report", e);
                  setAssignError("Failed to download patient report");
                }
              }}
            >
              Download PDF
            </Button>
          </Stack>
          <Typography>
            <b>Name:</b> {patient.firstName} {patient.lastName}
          </Typography>
          <Typography>
            <b>CIN:</b> {patient.cin || "-"}
          </Typography>
          <Typography>
            <b>Passport:</b> {patient.passport || "-"}
          </Typography>
          <Typography>
            <b>Email:</b> {patient.email || "-"}
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            className="mt-8"
            alignItems="center"
          >
            <Typography variant="subtitle1" className="font-semibold">
              Vaccinations
            </Typography>
            <Button
              size="small"
              disabled={vaccinationsLoading}
              onClick={() => loadVaccinations(patient.id)}
            >
              Refresh
            </Button>
          </Stack>
          {vaccinationsLoading && (
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              className="mt-4"
            >
              <CircularProgress size={18} />
              <Typography variant="body2">Loading vaccinations...</Typography>
            </Stack>
          )}
          {vaccinationsError && (
            <Typography color="error.main" variant="body2" className="mt-4">
              {vaccinationsError}
            </Typography>
          )}
          {!vaccinationsLoading &&
            !vaccinationsError &&
            vaccinations.length === 0 && (
              <Typography
                variant="body2"
                className="mt-4"
                color="text.secondary"
              >
                No vaccinations found.
              </Typography>
            )}
          {vaccinations.length > 0 && (
            <List dense className="mt-4">
              {vaccinations.map((v, idx) => {
                const vName =
                  v.vaccineName ||
                  (typeof v.vaccine === "string"
                    ? v.vaccine
                    : v.vaccine?.name) ||
                  v.name ||
                  "Vaccine";
                const dose = v.doseNumber || v.dose || 1;
                const status = v.status || v.state || "N/A";
                const scheduled =
                  v.scheduledDate || v.scheduled_at || v.date || v.createdAt;
                const administered =
                  v.administeredDate || v.administered_at || v.givenDate;
                const disabled = status === "DONE" || status === "CANCELLED";
                const conf = statusConfig(status);
                return (
                  <Grow in timeout={350} key={v.id || idx}>
                    <div>
                      <ListItem
                        alignItems="flex-start"
                        className="px-0"
                        sx={{
                          borderLeft: (theme) =>
                            `4px solid ${theme.palette[conf.color]?.main || theme.palette.divider}`,
                          mb: idx < vaccinations.length - 1 ? 1 : 0,
                          backgroundColor: (theme) =>
                            theme.palette.action.hover,
                          borderRadius: 1.2,
                        }}
                        secondaryAction={
                          <Stack direction="row" spacing={1}>
                            <Tooltip title="Mark as Done">
                              <span>
                                <IconButton
                                  size="small"
                                  disabled={disabled}
                                  onClick={() => openStatusDialog(v, "DONE")}
                                  aria-label="mark done"
                                  sx={(theme) => ({
                                    width: 34,
                                    height: 34,
                                    bgcolor: disabled
                                      ? "action.disabledBackground"
                                      : "success.main",
                                    color: disabled
                                      ? "action.disabled"
                                      : theme.palette.getContrastText(
                                          theme.palette.success.main
                                        ),
                                    boxShadow: disabled
                                      ? "none"
                                      : theme.shadows[2],
                                    "&:hover": {
                                      bgcolor: disabled
                                        ? "action.disabledBackground"
                                        : "success.dark",
                                    },
                                    transition:
                                      "background-color 0.2s, box-shadow 0.2s",
                                  })}
                                >
                                  <DoneIcon fontSize="small" />
                                </IconButton>
                              </span>
                            </Tooltip>
                            <Tooltip title="Cancel Vaccination">
                              <span>
                                <IconButton
                                  size="small"
                                  disabled={disabled}
                                  onClick={() =>
                                    openStatusDialog(v, "CANCELLED")
                                  }
                                  aria-label="cancel vaccination"
                                  sx={(theme) => ({
                                    width: 34,
                                    height: 34,
                                    bgcolor: disabled
                                      ? "action.disabledBackground"
                                      : "error.main",
                                    color: disabled
                                      ? "action.disabled"
                                      : theme.palette.getContrastText(
                                          theme.palette.error.main
                                        ),
                                    boxShadow: disabled
                                      ? "none"
                                      : theme.shadows[2],
                                    "&:hover": {
                                      bgcolor: disabled
                                        ? "action.disabledBackground"
                                        : "error.dark",
                                    },
                                    transition:
                                      "background-color 0.2s, box-shadow 0.2s",
                                  })}
                                >
                                  <CancelIcon fontSize="small" />
                                </IconButton>
                              </span>
                            </Tooltip>
                          </Stack>
                        }
                      >
                        <ListItemText
                          primary={
                            <Stack
                              direction="row"
                              spacing={1}
                              alignItems="center"
                            >
                              <Typography variant="subtitle2">
                                {vName} (Dose {dose})
                              </Typography>
                              <Chip
                                size="small"
                                color={conf.color as any}
                                label={conf.label}
                              />
                            </Stack>
                          }
                          secondary={
                            <Box
                              sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 2,
                                mt: 0.5,
                              }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Scheduled: {formatDate(scheduled)}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Administered: {formatDate(administered)}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                      {idx < vaccinations.length - 1 && (
                        <Divider component="li" sx={{ mx: 1 }} />
                      )}
                    </div>
                  </Grow>
                );
              })}
            </List>
          )}
        </Paper>
      )}

      {patient && (
        <Paper elevation={2} className="p-20" sx={{ borderRadius: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            3. Assign New Vaccination
          </Typography>
          <Stack spacing={2}>
            <TextField
              select
              label="Vaccine"
              value={vaccineName}
              onChange={(e) => setVaccineName(e.target.value)}
              fullWidth
            >
              <MenuItem value="">Select vaccine</MenuItem>
              {vaccines.map((v) => (
                <MenuItem key={v.id} value={v.name}>
                  {v.name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              label="Center"
              value={centerId}
              onChange={(e) => setCenterId(e.target.value)}
              fullWidth
            >
              <MenuItem value="">Select center</MenuItem>
              {centers.map((c) => (
                <MenuItem key={c.id} value={c.id}>
                  {c.name}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              type="date"
              label="Scheduled Date"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="Notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              fullWidth
              multiline
              minRows={2}
            />
            <Button
              variant="contained"
              onClick={handleAssign}
              disabled={
                assigning || !vaccineName || !centerId || !scheduledDate
              }
            >
              {assigning ? "Assigning..." : "Assign Vaccine"}
            </Button>
            {assignError && (
              <Typography color="error.main" variant="body2">
                {assignError}
              </Typography>
            )}
          </Stack>
        </Paper>
      )}

      <Dialog
        open={statusDialogOpen}
        onClose={() => !statusSubmitting && setStatusDialogOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          {statusDialogMode === "DONE"
            ? "Mark Vaccination as Done"
            : "Cancel Vaccination"}
        </DialogTitle>
        <DialogContent className="flex flex-col gap-16 mt-8">
          {statusDialogMode === "DONE" && (
            <TextField
              type="date"
              label="Administered Date"
              value={administeredDateInput}
              onChange={(e) => setAdministeredDateInput(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          )}
          <TextField
            label="Notes"
            value={notesInput}
            onChange={(e) => setNotesInput(e.target.value)}
            fullWidth
            multiline
            minRows={2}
            placeholder={
              statusDialogMode === "CANCELLED"
                ? "Reason for cancellation"
                : "Optional notes"
            }
          />
        </DialogContent>
        <DialogActions>
          <Button
            disabled={statusSubmitting}
            onClick={() => setStatusDialogOpen(false)}
          >
            Close
          </Button>
          <Button
            variant="contained"
            color={statusDialogMode === "CANCELLED" ? "error" : "success"}
            disabled={
              statusSubmitting ||
              (statusDialogMode === "DONE" && !administeredDateInput)
            }
            onClick={submitStatusUpdate}
            sx={{ minWidth: 130 }}
          >
            {statusSubmitting
              ? "Saving..."
              : statusDialogMode === "CANCELLED"
                ? "Confirm Cancel"
                : "Confirm Done"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={!!assignMessage}
        autoHideDuration={3000}
        onClose={() => setAssignMessage(null)}
      >
        <Alert severity="success" onClose={() => setAssignMessage(null)}>
          {assignMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
