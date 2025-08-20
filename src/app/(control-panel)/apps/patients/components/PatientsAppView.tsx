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
import Button from "@mui/material/Button";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";

export default function PatientsAppView() {
  const [q, setQ] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(20);
  const {
    patients,
    addPatient,
    updatePatient,
    assignVaccine,
    deletePatient,
    total,
  } = usePatients({ q, page, size });
  const [isLoading, setIsLoading] = useState(false);
  const [selected, setSelected] = useState<Patient | null>(null);
  const [tab, setTab] = useState(0);

  async function handleAdd(data: NewPatient) {
    try {
      setIsLoading(true);
      const p = await addPatient(data);
      setSelected(p as Patient);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error("Failed to add patient", e);
    } finally {
      setIsLoading(false);
    }
  }

  function handleAddPatientClick() {
    setTab(0);
    setTimeout(() => {
      const el = document.getElementById("patient-registration-form");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }

  return (
    <FusePageSimple
      header={
        <Paper
          elevation={0}
          className="relative w-full overflow-hidden"
          sx={(theme) => ({
            borderRadius: 0,
            color: theme.vars.palette.primary.contrastText,
            background: `linear-gradient(110deg, ${theme.vars.palette.primary.dark} 0%, ${theme.vars.palette.primary.main} 55%, ${theme.vars.palette.secondary.main} 120%)`,
            position: "relative",
            "&:before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background: `repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 6px), radial-gradient(circle at 18% 25%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 60%), radial-gradient(circle at 82% 70%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 55%)`,
              mixBlendMode: "overlay",
              pointerEvents: "none",
            },
            "&:after": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.25), rgba(0,0,0,0.1) 40%, rgba(0,0,0,0) 70%)",
              pointerEvents: "none",
            },
            borderBottom: `1px solid ${theme.vars.palette.divider}`,
            boxShadow:
              "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 8px 24px -12px rgba(0,0,0,0.45)",
          })}
        >
          {/* Soft glow elements */}
          <div className="pointer-events-none absolute -left-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-white/20 blur-2xl" />

          <div className="relative z-10 mx-auto flex w-full max-w-screen-2xl flex-col gap-8 px-6 py-12 sm:px-10 md:flex-row md:items-center md:justify-between md:gap-14 lg:px-16 lg:py-16">
            <div className="flex items-start gap-6 md:gap-10">
              <Avatar
                sx={{
                  bgcolor: "rgba(255,255,255,0.18)",
                  width: { xs: 52, sm: 60 },
                  height: { xs: 52, sm: 60 },
                  backdropFilter: "blur(6px)",
                  boxShadow: "0 4px 12px -4px rgba(0,0,0,0.35)",
                }}
              >
                <Icon>health_and_safety</Icon>
              </Avatar>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <Typography className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                    Patient Registry
                  </Typography>
                  <Typography
                    variant="body2"
                    className="max-w-prose text-sm font-medium opacity-90"
                  >
                    Manage demographic data & vaccination planning
                  </Typography>
                </div>
                <div className="flex flex-wrap items-center gap-3 md:hidden">
                  <Chip
                    size="small"
                    variant="filled"
                    sx={{
                      bgcolor: "rgba(255,255,255,0.16)",
                      color: "inherit",
                      fontWeight: 500,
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
                          sx={{ bgcolor: "rgba(255,255,255,0.32)" }}
                        >{`${selected.firstName?.[0] || ""}${selected.lastName?.[0] || ""}`}</Avatar>
                      }
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="hidden flex-col items-end gap-5 md:flex">
              <div className="flex flex-wrap justify-end gap-3">
                <Chip
                  size="small"
                  variant="filled"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.15)",
                    color: "inherit",
                    fontWeight: 500,
                  }}
                  label={`Patients: ${patients.length}`}
                />
                {selected && (
                  <Chip
                    size="small"
                    variant="outlined"
                    sx={{
                      borderColor: "rgba(255,255,255,0.35)",
                      color: "inherit",
                    }}
                    label={`${selected.firstName} ${selected.lastName}`}
                    avatar={
                      <Avatar
                        sx={{ bgcolor: "rgba(255,255,255,0.28)" }}
                      >{`${selected.firstName?.[0] || ""}${selected.lastName?.[0] || ""}`}</Avatar>
                    }
                  />
                )}
              </div>
              <div className="flex gap-3">
                <Button
                  variant="contained"
                  size="small"
                  color="secondary"
                  onClick={handleAddPatientClick}
                  startIcon={
                    <FuseSvgIcon size={18}>lucide:user-plus</FuseSvgIcon>
                  }
                  sx={{
                    backdropFilter: "blur(4px)",
                    backgroundColor: "rgba(255,255,255,0.18)",
                    color: "primary.contrastText",
                    textTransform: "none",
                    fontWeight: 600,
                    boxShadow: "0 2px 6px -2px rgba(0,0,0,0.4)",
                    "&:hover": { backgroundColor: "rgba(255,255,255,0.28)" },
                  }}
                >
                  Add Patient
                </Button>
              </div>
            </div>
          </div>
        </Paper>
      }
      content={
        <div className="space-y-24 p-14 pt-20 sm:space-y-32 sm:p-20 lg:p-24">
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
          {tab === 0 && (
            <div id="patient-registration-form">
              <PatientRegistrationForm onSubmit={handleAdd} />
            </div>
          )}
          {tab === 1 && (
            <div className="space-y-6">
              {isLoading && (
                <div className="text-sm text-textSecondary">
                  Loading patients...
                </div>
              )}
              <RegisteredPatientsTable
                patients={patients}
                updatePatient={updatePatient}
                assignVaccine={assignVaccine}
                deletePatient={deletePatient}
                total={total}
                page={page}
                size={size}
                onPageChange={(p) => setPage(p)}
                onSizeChange={(s) => {
                  setSize(s);
                  setPage(0);
                }}
                isLoading={isLoading}
                query={q || ""}
                onQueryChange={(val) => {
                  setQ(val || undefined);
                  setPage(0);
                }}
              />
            </div>
          )}
        </div>
      }
    />
  );
}
