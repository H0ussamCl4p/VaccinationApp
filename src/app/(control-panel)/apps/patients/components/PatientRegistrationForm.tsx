import { useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { NewPatient } from "../types/Patient";

interface Props {
  onSubmit: (data: NewPatient) => void;
}

const countryCityMap: Record<string, { country: string; cities: string[] }> = {
  MA: {
    country: "Morocco",
    cities: [
      "Casablanca",
      "Rabat",
      "Fes",
      "Marrakesh",
      "Tangier",
      "Agadir",
      "Meknes",
    ],
  },
  DZ: {
    country: "Algeria",
    cities: ["Algiers", "Oran", "Constantine", "Annaba", "Blida"],
  },
  TN: {
    country: "Tunisia",
    cities: ["Tunis", "Sfax", "Sousse", "Ettadhamen", "Kairouan"],
  },
  FR: {
    country: "France",
    cities: ["Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Nantes"],
  },
  ES: {
    country: "Spain",
    cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Bilbao"],
  },
  US: {
    country: "United States",
    cities: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"],
  },
  CA: {
    country: "Canada",
    cities: ["Toronto", "Montreal", "Vancouver", "Calgary", "Ottawa"],
  },
};

const nationalityOptions = [
  "Moroccan",
  "Algerian",
  "Tunisian",
  "French",
  "Spanish",
  "American",
  "Canadian",
  "Other",
];

const initial: NewPatient = {
  firstName: "",
  lastName: "",
  firstNameAr: "",
  lastNameAr: "",
  dateOfBirth: "",
  gender: "male",
  nationality: "",
  countryCode: "",
  country: "",
  city: "",
  phone: "",
  email: "",
  address: "",
  cin: "",
  passport: "",
};

export default function PatientRegistrationForm({ onSubmit }: Props) {
  const [form, setForm] = useState<NewPatient>(initial);
  const [success, setSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.dateOfBirth) return;
    onSubmit(form);
    setForm(initial);
    setSuccess(true);
  }

  return (
    <>
      <Paper className="p-16 sm:p-24 md:p-32" elevation={3}>
        <Typography variant="h5" className="font-bold mb-12 sm:mb-16">
          Register Patient
        </Typography>
        <form onSubmit={handleSubmit} className="w-full" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <TextField
                fullWidth
                label="First Name"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
                autoComplete="given-name"
              />
            </div>
            <div>
              <TextField
                fullWidth
                label="Last Name"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
                autoComplete="family-name"
              />
            </div>
            <div>
              <TextField
                fullWidth
                label="First Name (Arabic)"
                name="firstNameAr"
                value={form.firstNameAr}
                onChange={handleChange}
                inputProps={{ dir: "rtl", style: { textAlign: "right" } }}
              />
            </div>
            <div>
              <TextField
                fullWidth
                label="Last Name (Arabic)"
                name="lastNameAr"
                value={form.lastNameAr}
                onChange={handleChange}
                inputProps={{ dir: "rtl", style: { textAlign: "right" } }}
              />
            </div>
            <div>
              <TextField
                fullWidth
                type="date"
                label="Date of Birth"
                name="dateOfBirth"
                value={form.dateOfBirth}
                onChange={handleChange}
                required
                InputLabelProps={{ shrink: true }}
                helperText={
                  form.dateOfBirth
                    ? new Date(form.dateOfBirth).toLocaleDateString()
                    : " "
                }
                inputProps={{ max: new Date().toISOString().split("T")[0] }}
              />
            </div>
            <div>
              <TextField
                select
                fullWidth
                label="Gender"
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </TextField>
            </div>
            <div>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                inputProps={{ inputMode: "tel", pattern: "[0-9+ ]*" }}
                autoComplete="tel"
              />
            </div>
            <div>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                autoComplete="email"
              />
            </div>
            <div className="md:col-span-2">
              <TextField
                fullWidth
                multiline
                minRows={2}
                label="Address"
                name="address"
                value={form.address}
                onChange={handleChange}
                autoComplete="street-address"
              />
            </div>
            <div>
              <TextField
                fullWidth
                label="CIN"
                name="cin"
                value={form.cin}
                onChange={handleChange}
              />
            </div>
            <div>
              <TextField
                fullWidth
                label="Passport"
                name="passport"
                value={form.passport}
                onChange={handleChange}
              />
            </div>
            <div>
              <TextField
                select
                fullWidth
                label="Nationality"
                name="nationality"
                value={form.nationality}
                onChange={handleChange}
              >
                {nationalityOptions.map((n) => (
                  <MenuItem key={n} value={n}>
                    {n}
                  </MenuItem>
                ))}
              </TextField>
            </div>
            <div>
              <TextField
                select
                fullWidth
                label="Country"
                name="countryCode"
                value={form.countryCode}
                onChange={(e) => {
                  const code = e.target.value;
                  const meta = countryCityMap[code];
                  setForm((f) => ({
                    ...f,
                    countryCode: code,
                    country: meta?.country || "",
                    city: "",
                  }));
                }}
              >
                <MenuItem value="">--</MenuItem>
                {Object.entries(countryCityMap).map(([code, meta]) => (
                  <MenuItem key={code} value={code}>
                    {meta.country}
                  </MenuItem>
                ))}
              </TextField>
            </div>
            <div>
              <TextField
                select
                fullWidth
                label="City"
                name="city"
                value={form.city}
                onChange={handleChange}
                disabled={!form.countryCode}
              >
                <MenuItem value="">--</MenuItem>
                {form.countryCode &&
                  countryCityMap[form.countryCode]?.cities.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
              </TextField>
            </div>
          </div>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            className="mt-24"
          >
            <Button fullWidth variant="contained" color="primary" type="submit">
              Save
            </Button>
            <Button
              fullWidth
              variant="outlined"
              onClick={() => setForm(initial)}
            >
              Reset
            </Button>
          </Stack>
        </form>
      </Paper>
      <Snackbar
        open={success}
        autoHideDuration={3000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSuccess(false)}
          severity="success"
          sx={{ width: "100%" }}
          variant="filled"
        >
          Patient registered successfully!
        </Alert>
      </Snackbar>
    </>
  );
}
