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

interface Props {
  open: boolean;
  onClose: () => void;
  onAssign: (
    assignment: Omit<VaccineAssignment, "id" | "status"> & {
      status?: VaccineAssignment["status"];
    }
  ) => void;
}

const vaccineOptions = [
  "COVID-19",
  "Influenza",
  "Hepatitis B",
  "HPV",
  "Tetanus",
];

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
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit() {
    if (!form.vaccineName || !form.scheduledDate) return;
    onAssign({
      vaccineName: form.vaccineName,
      scheduledDate: form.scheduledDate,
      notes: form.notes,
      status: form.status as VaccineAssignment["status"],
    });
    setForm({
      vaccineName: "",
      scheduledDate: "",
      status: "pending",
      notes: "",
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
          >
            {vaccineOptions.map((v) => (
              <MenuItem key={v} value={v}>
                {v}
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
