import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Icon from "@mui/material/Icon";
import { ChangeEvent } from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function PatientSearchBar({ value, onChange }: Props) {
  function handle(e: ChangeEvent<HTMLInputElement>) {
    onChange(e.target.value);
  }
  return (
    <TextField
      size="small"
      placeholder="Search patients (name, CIN, passport, email)"
      value={value}
      onChange={handle}
      fullWidth
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Icon fontSize="small">search</Icon>
          </InputAdornment>
        ),
      }}
    />
  );
}
