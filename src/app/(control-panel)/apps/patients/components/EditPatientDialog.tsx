import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import { Patient } from "../types/Patient";
import { useState, useEffect } from "react";

interface Props {
  open: boolean;
  patient: Patient | null;
  onClose: () => void;
  onSave: (id: string, patch: Partial<Patient>) => void;
}

export default function EditPatientDialog({
  open,
  patient,
  onClose,
  onSave,
}: Props) {
  const [local, setLocal] = useState<Partial<Patient>>({});

  useEffect(() => {
    if (patient) setLocal(patient);
  }, [patient]);

  function handleChange(field: keyof Patient) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setLocal((l) => ({ ...l, [field]: e.target.value }));
    };
  }

  function handleSubmit() {
    if (patient) onSave(patient.id, local);
    onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Edit Patient</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2} className="mt-8">
          <TextField
            label="First Name"
            value={local.firstName || ""}
            onChange={handleChange("firstName")}
            fullWidth
          />
          <TextField
            label="Last Name"
            value={local.lastName || ""}
            onChange={handleChange("lastName")}
            fullWidth
          />
          <TextField
            label="Phone"
            value={local.phone || ""}
            onChange={handleChange("phone")}
            fullWidth
          />
          <TextField
            label="Email"
            value={local.email || ""}
            onChange={handleChange("email")}
            fullWidth
          />
          <TextField
            label="CIN"
            value={local.cin || ""}
            onChange={handleChange("cin")}
            fullWidth
          />
          <TextField
            label="Passport"
            value={local.passport || ""}
            onChange={handleChange("passport")}
            fullWidth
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
