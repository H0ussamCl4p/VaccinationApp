import FusePageSimple from "@fuse/core/FusePageSimple";
import { usePatients } from "../api/usePatients";
import PatientRegistrationForm from "./PatientRegistrationForm";
import { useState } from "react";
import { Patient, NewPatient } from "../types/Patient";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import RegisteredPatientsTable from "./RegisteredPatientsTable";
import Icon from "@mui/material/Icon";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";

export default function PatientsAppView() {
  const { patients, addPatient, updatePatient, assignVaccine } = usePatients();
  const [selected, setSelected] = useState<Patient | null>(null);
  const [tab, setTab] = useState(0);

  function handleAdd(data: NewPatient) {
    const p = addPatient(data);
    setSelected(p);
  }

  return (
    <FusePageSimple
      header={
        <Paper
          elevation={0}
          className="w-full relative overflow-hidden"
          sx={{
            borderRadius: 0,
            background: (theme) =>
              `linear-gradient(120deg, ${theme.vars.palette.primary.dark} 0%, ${theme.vars.palette.primary.main} 35%, ${theme.vars.palette.secondary.main} 90%)`,
            color: "primary.contrastText",
            "&:before": {
              content: '""',
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.18) 0, rgba(255,255,255,0) 60%), radial-gradient(circle at 85% 70%, rgba(255,255,255,0.15) 0, rgba(255,255,255,0) 55%), repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0, rgba(255,255,255,0.04) 2px, rgba(255,255,255,0) 2px, rgba(255,255,255,0) 6px)",
              pointerEvents: "none",
            },
            borderBottom: (theme) => `1px solid ${theme.vars.palette.divider}`,
          }}
        >
          {/* Decorative floating shapes */}
          <div className="pointer-events-none absolute -top-10 -right-10 opacity-30 blur-xl w-48 h-48 rounded-full bg-white/20" />
          <div className="pointer-events-none absolute bottom-0 left-0 translate-y-1/2 opacity-20 w-64 h-64 rounded-full bg-white/10" />
          <div className="flex flex-col gap-12 px-20 py-20 sm:flex-row sm:items-center sm:justify-between relative z-10">
            <div className="flex items-start gap-12">
              <Avatar
                sx={{
                  bgcolor: "rgba(255,255,255,0.18)",
                  width: 56,
                  height: 56,
                  backdropFilter: "blur(6px)",
                }}
              >
                <Icon>health_and_safety</Icon>
              </Avatar>
              <div className="flex flex-col">
                <Typography className="text-3xl font-bold tracking-tight">
                  Patient Registry
                </Typography>
                <Typography
                  variant="body2"
                  className="opacity-90 mt-4"
                >{`Manage demographic data & vaccination planning`}</Typography>
              </div>
            </div>
            <div className="flex items-center flex-wrap gap-8">
              <Chip
                size="small"
                color="default"
                variant="filled"
                sx={{
                  bgcolor: "rgba(255,255,255,0.18)",
                  color: "inherit",
                }}
                label={`Patients: ${patients.length}`}
              />
              {selected && (
                <Chip
                  size="small"
                  variant="outlined"
                  sx={{
                    borderColor: "rgba(255,255,255,0.4)",
                    color: "inherit",
                  }}
                  label={`${selected.firstName} ${selected.lastName}`}
                  avatar={
                    <Avatar
                      sx={{ bgcolor: "rgba(255,255,255,0.3)" }}
                    >{`${selected.firstName?.[0] || ""}${selected.lastName?.[0] || ""}`}</Avatar>
                  }
                />
              )}
            </div>
          </div>
        </Paper>
      }
      content={
        <div className="p-16 sm:p-24 space-y-24 sm:space-y-32">
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            aria-label="Patient tabs"
            variant="scrollable"
            allowScrollButtonsMobile
          >
            <Tab label="Register" />
            <Tab label="Registered" />
          </Tabs>
          {tab === 0 && <PatientRegistrationForm onSubmit={handleAdd} />}
          {tab === 1 && (
            <RegisteredPatientsTable
              patients={patients}
              updatePatient={updatePatient}
              assignVaccine={assignVaccine}
            />
          )}
        </div>
      }
    />
  );
}
