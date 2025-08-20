import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Patient } from "../types/Patient";
import { useCallback, useMemo, useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import PatientSearchBar from "./PatientSearchBar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import Icon from "@mui/material/Icon";
import EditPatientDialog from "./EditPatientDialog";
import AssignVaccineDialog from "./AssignVaccineDialog";
import { VaccineAssignment } from "../types/Patient";
import TablePagination from "@mui/material/TablePagination";
import Skeleton from "@mui/material/Skeleton";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Collapse from "@mui/material/Collapse";

interface Props {
  patients: Patient[];
  updatePatient?: (id: string, patch: Partial<Patient>) => void;
  assignVaccine?: (
    id: string,
    assign: Omit<VaccineAssignment, "id" | "status"> & {
      status?: VaccineAssignment["status"];
    }
  ) => void;
  deletePatient?: (id: string) => void;
  total?: number;
  page?: number;
  size?: number;
  onPageChange?: (page: number) => void;
  onSizeChange?: (size: number) => void;
  isLoading?: boolean;
  query?: string;
  onQueryChange?: (q: string) => void; // for server-side search hook
}

export default function RegisteredPatientsTable({
  patients,
  updatePatient,
  assignVaccine,
  deletePatient,
  total,
  page = 0,
  size = 20,
  onPageChange,
  onSizeChange,
  isLoading,
  query: externalQuery,
  onQueryChange,
}: Props) {
  const [selected, setSelected] = useState<Patient | null>(null);
  const [internalQuery, setInternalQuery] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));

  const query = externalQuery !== undefined ? externalQuery : internalQuery;

  const handleQueryChange = useCallback(
    (val: string) => {
      if (onQueryChange) onQueryChange(val);
      else setInternalQuery(val);
    },
    [onQueryChange]
  );

  const filtered = useMemo(
    () =>
      patients.filter((p) => {
        const q = query.toLowerCase();
        return [
          p.firstName,
          p.lastName,
          p.firstNameAr,
          p.lastNameAr,
          p.cin,
          p.passport,
          p.email,
        ]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q));
      }),
    [patients, query]
  );

  const ageFromDob = (dob?: string) => {
    if (!dob) return "";
    const d = new Date(dob);
    if (isNaN(d.getTime())) return "";
    const diff = Date.now() - d.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  };

  function onEdit(id: string, patch: Partial<Patient>) {
    if (updatePatient) updatePatient(id, patch);
  }
  function onAssign(
    assign: Omit<VaccineAssignment, "id" | "status"> & {
      status?: VaccineAssignment["status"];
    }
  ) {
    if (selected && assignVaccine) assignVaccine(selected.id, assign);
  }

  return (
    <Paper className="p-16" elevation={2}>
      <Stack
        direction="row"
        alignItems="center"
        spacing={2}
        className="mb-12 flex-wrap"
      >
        <Typography variant="h6" className="grow min-w-[180px]">
          Registered Patients
        </Typography>
        <Chip
          size="small"
          label={`${filtered.length}${total !== undefined ? ` / ${total}` : ""}`}
          variant="outlined"
        />
      </Stack>
      <div className="flex flex-col gap-12 mb-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
          <PatientSearchBar value={query} onChange={handleQueryChange} />
          {query && (
            <Button size="small" onClick={() => handleQueryChange("")}>
              Clear
            </Button>
          )}
        </div>
        <div className="flex gap-8 flex-wrap">
          <Tooltip title="Edit Selected" disableHoverListener={!selected}>
            <span>
              <Button
                size="small"
                variant="outlined"
                startIcon={<Icon>edit</Icon>}
                disabled={!selected}
                onClick={() => setEditOpen(true)}
              >
                Edit
              </Button>
            </span>
          </Tooltip>
          <Tooltip title="Assign Vaccine" disableHoverListener={!selected}>
            <span>
              <Button
                size="small"
                variant="contained"
                startIcon={<Icon>vaccines</Icon>}
                disabled={!selected}
                onClick={() => setAssignOpen(true)}
              >
                Assign
              </Button>
            </span>
          </Tooltip>
          <Tooltip title="Delete Patient" disableHoverListener={!selected}>
            <span>
              <Button
                size="small"
                variant="text"
                color="error"
                startIcon={<Icon>delete</Icon>}
                disabled={!selected}
                onClick={() => {
                  if (selected && deletePatient) {
                    if (
                      window.confirm(
                        `Delete patient ${selected.firstName} ${selected.lastName}?`
                      )
                    ) {
                      deletePatient(selected.id);
                      setSelected(null);
                    }
                  }
                }}
              >
                Delete
              </Button>
            </span>
          </Tooltip>
        </div>
      </div>
      {isLoading && patients.length === 0 && (
        <div className="space-y-12">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={isXs ? 140 : 48} />
          ))}
        </div>
      )}
      {!isLoading && patients.length === 0 && (
        <Typography color="text.secondary">No patients yet.</Typography>
      )}
      {patients.length > 0 && (
        <Box className="overflow-auto -mx-8 sm:mx-0">
          {!isXs && (
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                    Arabic
                  </TableCell>
                  <TableCell>DOB</TableCell>
                  <TableCell>Age</TableCell>
                  <TableCell>Gender</TableCell>
                  <TableCell sx={{ display: { xs: "none", lg: "table-cell" } }}>
                    Phone
                  </TableCell>
                  <TableCell sx={{ display: { xs: "none", lg: "table-cell" } }}>
                    Email
                  </TableCell>
                  <TableCell>CIN</TableCell>
                  <TableCell sx={{ display: { xs: "none", xl: "table-cell" } }}>
                    Passport
                  </TableCell>
                  <TableCell sx={{ display: { xs: "none", xl: "table-cell" } }}>
                    Nationality
                  </TableCell>
                  <TableCell sx={{ display: { xs: "none", xl: "table-cell" } }}>
                    Location
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((p) => {
                  const isSel = selected?.id === p.id;
                  return (
                    <TableRow
                      key={p.id}
                      hover
                      selected={isSel}
                      onClick={() => setSelected(p)}
                      className="cursor-pointer"
                      sx={{ transition: "background 160ms" }}
                    >
                      <TableCell className="whitespace-nowrap font-medium">
                        {p.firstName} {p.lastName}
                        <Box
                          component="span"
                          sx={{ ml: 1, opacity: 0.6, fontSize: 12 }}
                        >
                          {p.email || p.phone || ""}
                        </Box>
                      </TableCell>
                      <TableCell
                        sx={{ display: { xs: "none", md: "table-cell" } }}
                      >
                        {(p.firstNameAr || "") + " " + (p.lastNameAr || "")}
                      </TableCell>
                      <TableCell>
                        {p.dateOfBirth &&
                          new Date(p.dateOfBirth).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{ageFromDob(p.dateOfBirth)}</TableCell>
                      <TableCell>{p.gender}</TableCell>
                      <TableCell
                        sx={{ display: { xs: "none", lg: "table-cell" } }}
                      >
                        {p.phone}
                      </TableCell>
                      <TableCell
                        sx={{ display: { xs: "none", lg: "table-cell" } }}
                      >
                        {p.email}
                      </TableCell>
                      <TableCell>{p.cin}</TableCell>
                      <TableCell
                        sx={{ display: { xs: "none", xl: "table-cell" } }}
                      >
                        {p.passport}
                      </TableCell>
                      <TableCell
                        sx={{ display: { xs: "none", xl: "table-cell" } }}
                      >
                        {p.nationality}
                      </TableCell>
                      <TableCell
                        sx={{ display: { xs: "none", xl: "table-cell" } }}
                      >
                        {(p.country || "-") + (p.city ? ` / ${p.city}` : "")}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
          {isXs && (
            <div className="space-y-12">
              {filtered.map((p) => {
                const isSel = selected?.id === p.id;
                const expanded = expandedCard === p.id;
                return (
                  <div
                    key={p.id}
                    className={`rounded-xl border p-14 pt-16 relative transition shadow-sm bg-card cursor-pointer ${
                      isSel ? "ring-2 ring-primary" : "hover:shadow-md"
                    }`}
                    onClick={() => setSelected(p)}
                  >
                    <div className="flex items-start justify-between gap-8">
                      <div>
                        <div className="font-semibold leading-tight">
                          {p.firstName} {p.lastName}
                        </div>
                        <div className="text-[11px] uppercase tracking-wide text-textSecondary mt-2 flex flex-wrap gap-4">
                          <span>{p.gender}</span>
                          {p.dateOfBirth && (
                            <span>
                              DOB:{" "}
                              {new Date(p.dateOfBirth).toLocaleDateString()}
                            </span>
                          )}
                          {p.dateOfBirth && (
                            <span>Age: {ageFromDob(p.dateOfBirth)}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditOpen(true);
                          }}
                        >
                          <Icon fontSize="inherit">edit</Icon>
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            setAssignOpen(true);
                          }}
                        >
                          <Icon fontSize="inherit">vaccines</Icon>
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (
                              deletePatient &&
                              window.confirm(
                                `Delete patient ${p.firstName} ${p.lastName}?`
                              )
                            ) {
                              deletePatient(p.id);
                              if (selected?.id === p.id) setSelected(null);
                            }
                          }}
                        >
                          <Icon fontSize="inherit">delete</Icon>
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedCard(expanded ? null : p.id);
                          }}
                        >
                          <Icon fontSize="inherit">
                            {expanded ? "expand_less" : "expand_more"}
                          </Icon>
                        </IconButton>
                      </div>
                    </div>
                    <Collapse in={expanded} timeout="auto" unmountOnExit>
                      <Divider className="my-12" />
                      <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-[13px] leading-relaxed">
                        <span className="text-textSecondary">Arabic:</span>
                        <span>
                          {(p.firstNameAr || "") + " " + (p.lastNameAr || "") ||
                            "-"}
                        </span>
                        <span className="text-textSecondary">Phone:</span>
                        <span>{p.phone || "-"}</span>
                        <span className="text-textSecondary">Email:</span>
                        <span>{p.email || "-"}</span>
                        <span className="text-textSecondary">CIN:</span>
                        <span>{p.cin || "-"}</span>
                        <span className="text-textSecondary">Passport:</span>
                        <span>{p.passport || "-"}</span>
                        <span className="text-textSecondary">Nationality:</span>
                        <span>{p.nationality || "-"}</span>
                        <span className="text-textSecondary">Location:</span>
                        <span>
                          {(p.country || "-") + (p.city ? ` / ${p.city}` : "")}
                        </span>
                      </div>
                    </Collapse>
                  </div>
                );
              })}
            </div>
          )}
        </Box>
      )}
      {patients.length > 0 && (total === undefined || total > size) && (
        <TablePagination
          component="div"
          count={total ?? filtered.length}
          page={page}
          onPageChange={(_, newPage) => onPageChange && onPageChange(newPage)}
          rowsPerPage={size}
          onRowsPerPageChange={(e) =>
            onSizeChange && onSizeChange(parseInt(e.target.value, 10))
          }
          labelRowsPerPage="Per page"
        />
      )}
      <EditPatientDialog
        open={editOpen}
        patient={selected}
        onClose={() => setEditOpen(false)}
        onSave={onEdit}
      />
      <AssignVaccineDialog
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        onAssign={onAssign}
      />
    </Paper>
  );
}
