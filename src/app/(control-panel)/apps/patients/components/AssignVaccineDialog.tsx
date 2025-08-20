import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import { VaccineAssignment } from "../types/Patient";
import CircularProgress from "@mui/material/CircularProgress";
import { useCatalog } from "../api/useCatalog";

interface Props {
  open: boolean;
  onClose: () => void;
  onAssign: (
    assignment: Omit<VaccineAssignment, "id" | "status"> & {
      status?: VaccineAssignment["status"];
    }
  ) => void;
}

// Removed static vaccine list; pulling from catalog API

export default function AssignVaccineDialog({
  open,
  onClose,
  onAssign,
}: Props) {
  const [form, setForm] = useState({
    vaccineName: "",
    scheduledDate: "",
    status: "pending",
    notes: "",
    centerId: "",
  });
  const { vaccines, centers, vaccinesLoading, centersLoading } = useCatalog();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit() {
    if (!form.vaccineName || !form.scheduledDate || !form.centerId) return;
    const center = centers.find((c) => c.id === form.centerId);
    onAssign({
      vaccineName: form.vaccineName,
      scheduledDate: form.scheduledDate,
      notes: form.notes,
      status: form.status as VaccineAssignment["status"],
      centerId: form.centerId,
      centerName: center?.name,
    });
    setForm({
      vaccineName: "",
      scheduledDate: "",
      status: "pending",
      notes: "",
      centerId: "",
    });
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Assign Vaccine</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2} className="mt-8">
          <TextField
            select
            fullWidth
            label="Vaccine"
            name="vaccineName"
            value={form.vaccineName}
            onChange={handleChange}
            helperText={vaccinesLoading ? "Loading vaccines..." : undefined}
            disabled={vaccinesLoading}
          >
            {vaccines.map((v) => (
              <MenuItem key={v.id} value={v.name}>
                {v.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            fullWidth
            label="Center"
            name="centerId"
            value={form.centerId}
            onChange={handleChange}
            helperText={centersLoading ? "Loading centers..." : undefined}
            disabled={centersLoading}
          >
            {centers.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
                {c.city ? ` – ${c.city}` : ""}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            type="date"
            fullWidth
            label="Scheduled Date"
            name="scheduledDate"
            value={form.scheduledDate}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            select
            fullWidth
            label="Status"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="missed">Missed</MenuItem>
          </TextField>
          <TextField
            multiline
            minRows={2}
            fullWidth
            label="Notes"
            name="notes"
            value={form.notes}
            onChange={handleChange}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
