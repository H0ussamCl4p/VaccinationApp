import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Patient } from "../types/Patient";
import { useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import PatientSearchBar from "./PatientSearchBar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import Icon from "@mui/material/Icon";
import EditPatientDialog from "./EditPatientDialog";
import AssignVaccineDialog from "./AssignVaccineDialog";
import { VaccineAssignment } from "../types/Patient";

interface Props {
  patients: Patient[];
  updatePatient?: (id: string, patch: Partial<Patient>) => void;
  assignVaccine?: (
    id: string,
    assign: Omit<VaccineAssignment, "id" | "status"> & {
      status?: VaccineAssignment["status"];
    }
  ) => void;
}

export default function RegisteredPatientsTable({
  patients,
  updatePatient,
  assignVaccine,
}: Props) {
  const [selected, setSelected] = useState<Patient | null>(null);
  const [query, setQuery] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  const filtered = patients.filter((p) => {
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
  });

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
      <Typography variant="h6" className="mb-8">
        Registered Patients
      </Typography>
      <div className="flex flex-col gap-12 mb-16 sm:flex-row sm:items-center sm:justify-between">
        <PatientSearchBar value={query} onChange={setQuery} />
        <div className="flex gap-8">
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
        </div>
      </div>
      {patients.length === 0 ? (
        <Typography color="text.secondary">No patients yet.</Typography>
      ) : (
        <Box className="overflow-auto -mx-8 sm:mx-0">
          {!isXs && (
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Name (Arabic)</TableCell>
                  <TableCell>DOB</TableCell>
                  <TableCell>Gender</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>CIN</TableCell>
                  <TableCell>Passport</TableCell>
                  <TableCell>Nationality</TableCell>
                  <TableCell>Country</TableCell>
                  <TableCell>City</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow
                    key={p.id}
                    hover
                    selected={selected?.id === p.id}
                    onClick={() => setSelected(p)}
                    className="cursor-pointer"
                  >
                    <TableCell>
                      {p.firstName} {p.lastName}
                    </TableCell>
                    <TableCell>
                      {p.firstNameAr || ""} {p.lastNameAr || ""}
                    </TableCell>
                    <TableCell>
                      {p.dateOfBirth &&
                        new Date(p.dateOfBirth).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{p.gender}</TableCell>
                    <TableCell>{p.phone}</TableCell>
                    <TableCell>{p.email}</TableCell>
                    <TableCell>{p.cin}</TableCell>
                    <TableCell>{p.passport}</TableCell>
                    <TableCell>{p.nationality}</TableCell>
                    <TableCell>{p.country}</TableCell>
                    <TableCell>{p.city}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          {isXs && (
            <div className="space-y-12">
              {filtered.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className={`rounded-lg border p-12 cursor-pointer ${
                    selected?.id === p.id ? "ring-2 ring-primary" : ""
                  }`}
                >
                  <div className="font-semibold">
                    {p.firstName} {p.lastName}
                  </div>
                  <div className="text-xs text-textSecondary">
                    {p.firstNameAr || ""} {p.lastNameAr || ""}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                    <span className="text-textSecondary">DOB:</span>
                    <span>
                      {p.dateOfBirth &&
                        new Date(p.dateOfBirth).toLocaleDateString()}
                    </span>
                    <span className="text-textSecondary">Gender:</span>
                    <span>{p.gender}</span>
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
                    <span className="text-textSecondary">Country:</span>
                    <span>{p.country || "-"}</span>
                    <span className="text-textSecondary">City:</span>
                    <span>{p.city || "-"}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Box>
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
