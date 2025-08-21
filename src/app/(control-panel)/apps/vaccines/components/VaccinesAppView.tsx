import { useState } from "react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import FusePageSimple from "@fuse/core/FusePageSimple";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Icon from "@mui/material/Icon";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { useVaccines } from "../api/useVaccines";
import { VaccineItem } from "../api/vaccinesApiService";

export default function VaccinesAppView() {
  const { vaccines, isLoading, addVaccine, updateVaccine, deleteVaccine } =
    useVaccines();
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<VaccineItem | null>(null);
  const [infoTarget, setInfoTarget] = useState<VaccineItem | null>(null);
  const [form, setForm] = useState({
    name: "",
    code: "",
    manufacturer: "",
    requiredDoses: "",
  });

  function openCreate() {
    setEditing(null);
    setForm({
      name: "",
      code: "",
      manufacturer: "",
      requiredDoses: "",
    });
    setDialogOpen(true);
  }
  function openEdit(v: VaccineItem) {
    setEditing(v);
    setForm({
      name: v.name || "",
      code: v.code || "",
      manufacturer: v.manufacturer || "",
      requiredDoses: v.requiredDoses?.toString() || "",
    });
    setDialogOpen(true);
  }
  async function handleSave() {
    if (!form.name) return;
    const payload: any = {
      ...form,
      requiredDoses: form.requiredDoses
        ? Number(form.requiredDoses)
        : undefined,
    };
    if (editing) await updateVaccine(editing.id, payload);
    else await addVaccine(payload);
    setDialogOpen(false);
  }

  return (
    <>
      <FusePageSimple
        header={
          <Paper
            elevation={0}
            className="p-16 flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
            sx={(t) => ({
              background: t.palette.primary.main,
              color: t.palette.primary.contrastText,
            })}
          >
            <div>
              <Typography className="text-2xl font-bold">
                Vaccines Catalog
              </Typography>
              <Typography variant="body2" className="opacity-80">
                Manage vaccines list
              </Typography>
            </div>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
              onClick={openCreate}
            >
              Add Vaccine
            </Button>
          </Paper>
        }
        content={
          <div className="p-24 space-y-24">
            <Paper className="p-16">
              {isLoading && <div>Loading...</div>}
              {!isLoading && (
                <TableContainer className="max-h-[70vh] overflow-auto -mx-8 sm:mx-0 px-8 sm:px-0">
                  <Table size="small" stickyHeader className="min-w-[520px]">
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{
                            background: theme.palette.primary.dark,
                            color: theme.palette.primary.contrastText,
                            fontWeight: 600,
                          }}
                        >
                          Name
                        </TableCell>
                        <TableCell
                          className="hidden xs:table-cell"
                          sx={{
                            background: theme.palette.primary.dark,
                            color: theme.palette.primary.contrastText,
                            fontWeight: 600,
                          }}
                        >
                          Code
                        </TableCell>
                        <TableCell
                          className="hidden sm:table-cell"
                          sx={{
                            background: theme.palette.primary.dark,
                            color: theme.palette.primary.contrastText,
                            fontWeight: 600,
                          }}
                        >
                          Manufacturer
                        </TableCell>
                        <TableCell
                          className="hidden xs:table-cell"
                          sx={{
                            background: theme.palette.primary.dark,
                            color: theme.palette.primary.contrastText,
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                          }}
                        >
                          Required Doses
                        </TableCell>
                        <TableCell
                          align="right"
                          sx={{
                            background: theme.palette.primary.dark,
                            color: theme.palette.primary.contrastText,
                            fontWeight: 600,
                          }}
                        >
                          Actions
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {vaccines.map((v, idx) => {
                        const dose = v.requiredDoses ?? 0;
                        let chipColor:
                          | "default"
                          | "primary"
                          | "secondary"
                          | "success"
                          | "warning"
                          | "info"
                          | "error" = "default";
                        if (dose === 1) chipColor = "success";
                        else if (dose === 2) chipColor = "info";
                        else if (dose >= 3) chipColor = "warning";
                        return (
                          <TableRow
                            key={v.id}
                            hover
                            sx={{
                              backgroundColor:
                                idx % 2
                                  ? theme.palette.mode === "dark"
                                    ? "rgba(255,255,255,0.02)"
                                    : "rgba(0,0,0,0.02)"
                                  : undefined,
                            }}
                          >
                            <TableCell sx={{ fontWeight: 500 }}>
                              {v.name}
                            </TableCell>
                            <TableCell className="hidden xs:table-cell">
                              {v.code || "-"}
                            </TableCell>
                            <TableCell className="hidden sm:table-cell">
                              {v.manufacturer || "-"}
                            </TableCell>
                            <TableCell className="hidden xs:table-cell">
                              {dose ? (
                                <Chip
                                  size="small"
                                  color={chipColor}
                                  label={dose}
                                />
                              ) : (
                                <Chip
                                  size="small"
                                  variant="outlined"
                                  label="-"
                                />
                              )}
                            </TableCell>
                            <TableCell
                              align="right"
                              className="space-x-4 whitespace-nowrap"
                            >
                              {isXs && (
                                <Button
                                  size="small"
                                  variant="outlined"
                                  onClick={() => setInfoTarget(v)}
                                >
                                  More
                                </Button>
                              )}
                              <Button size="small" onClick={() => openEdit(v)}>
                                Edit
                              </Button>
                              <Button
                                size="small"
                                color="error"
                                onClick={() => {
                                  if (
                                    window.confirm(`Delete vaccine ${v.name}?`)
                                  )
                                    deleteVaccine(v.id);
                                }}
                              >
                                Del
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                      {vaccines.length === 0 && (
                        <TableRow>
                          <TableCell
                            colSpan={5}
                            className="text-center text-textSecondary"
                          >
                            No vaccines
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          </div>
        }
      />
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{editing ? "Edit Vaccine" : "Add Vaccine"}</DialogTitle>
        <DialogContent dividers className="space-y-16 pt-16">
          <Stack spacing={2}>
            <TextField
              label="Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
              autoFocus
            />
            <TextField
              label="Code"
              value={form.code}
              onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))}
            />
            <TextField
              label="Manufacturer"
              value={form.manufacturer}
              onChange={(e) =>
                setForm((f) => ({ ...f, manufacturer: e.target.value }))
              }
            />
            <TextField
              label="Required Doses"
              type="number"
              value={form.requiredDoses}
              onChange={(e) =>
                setForm((f) => ({ ...f, requiredDoses: e.target.value }))
              }
              inputProps={{ min: 1 }}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSave}
            disabled={!form.name}
          >
            {editing ? "Save" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={Boolean(infoTarget)}
        onClose={() => setInfoTarget(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Vaccine Details</DialogTitle>
        <DialogContent dividers className="space-y-12">
          {infoTarget && (
            <div className="text-sm space-y-8">
              <div>
                <span className="font-semibold">Name:</span> {infoTarget.name}
              </div>
              <div>
                <span className="font-semibold">Code:</span>{" "}
                {infoTarget.code || "-"}
              </div>
              <div>
                <span className="font-semibold">Manufacturer:</span>{" "}
                {infoTarget.manufacturer || "-"}
              </div>
              <div>
                <span className="font-semibold">Required Doses:</span>{" "}
                {infoTarget.requiredDoses ?? "-"}
              </div>
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInfoTarget(null)}>Close</Button>
          {infoTarget && (
            <Button
              onClick={() => {
                setEditing(infoTarget);
                setForm({
                  name: infoTarget.name || "",
                  code: infoTarget.code || "",
                  manufacturer: infoTarget.manufacturer || "",
                  requiredDoses: infoTarget.requiredDoses?.toString() || "",
                });
                setInfoTarget(null);
                setDialogOpen(true);
              }}
              variant="contained"
            >
              Edit
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
}
