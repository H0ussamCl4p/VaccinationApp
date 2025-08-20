import { useMemo, useState, useEffect } from "react";
import api from "@/utils/api";
import FusePageSimple from "@fuse/core/FusePageSimple";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import Select from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import IconButton from "@mui/material/IconButton";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import useUser from "@auth/useUser";
import { useUsers } from "../api/useUsers";
import { AppUser, NewAppUser, UserRole, UserStatus } from "../types/User";

const roles: UserRole[] = ["user", "admin", "root"];
// Moroccan administrative regions (12)
const regions = [
  "Tanger-Tetouan-Al Hoceima",
  "Oriental",
  "Fès-Meknès",
  "Rabat-Salé-Kénitra",
  "Béni Mellal-Khénifra",
  "Casablanca-Settat",
  "Marrakech-Safi",
  "Drâa-Tafilalet",
  "Souss-Massa",
  "Guelmim-Oued Noun",
  "Laâyoune-Sakia El Hamra",
  "Dakhla-Oued Ed-Dahab",
];
// Status filter removed per request (statuses retained in data model but no UI filter)

export default function UsersAppView() {
  const { data: authUser } = useUser();
  const roleValues = useMemo<string[]>(() => {
    if (!authUser?.role) return [];
    return Array.isArray(authUser.role)
      ? authUser.role.map(String)
      : [String(authUser.role)];
  }, [authUser?.role]);
  const [isRoot, setIsRoot] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const me: any = await api.get("me").json();
        const blob = JSON.stringify(me).toLowerCase();
        const hasRoot =
          /role_root/i.test(blob) ||
          /"ROLE_ROOT"/i.test(blob) ||
          /"root"/i.test(blob);
        const hasAdmin =
          /role_admin/i.test(blob) ||
          /"ROLE_ADMIN"/i.test(blob) ||
          /"admin"/i.test(blob);
        if (!cancelled) {
          setIsRoot(hasRoot);
          if (!hasRoot && hasAdmin) setIsAdmin(true);
        }
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  const {
    users,
    total,
    addUser,
    addRootUser,
    addAdminUser,
    removeUserByEmail,
    updateUserRole,
    updateUserRoleLoading,
    refetchUsers,
    isLoading,
    isRoot: rootMode,
    isAdmin: adminMode,
    rawUsers,
  } = useUsers({ isRoot, isAdmin });

  const elevatedMode = rootMode || adminMode; // listing all users via elevated endpoint

  // Removed raw detail dialog; keeping profile & role dialogs only
  const [profileUserIdx, setProfileUserIdx] = useState<number | null>(null);
  const [profileRoleValue, setProfileRoleValue] = useState<UserRole>("user");
  const [open, setOpen] = useState(false);
  const [rootCreateOpen, setRootCreateOpen] = useState(false);
  const [rootCreate, setRootCreate] = useState({
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    firstName: "",
    lastName: "",
    region: "",
    department: "",
    dateOfBirth: "", // dd-MM-yyyy
    role: "admin" as UserRole,
  });
  const [form, setForm] = useState<NewAppUser>({
    firstName: "",
    lastName: "",
    email: "",
    role: "user",
    status: "active",
    department: "",
  });
  const [search, setSearch] = useState("");
  const [roleDialogUser, setRoleDialogUser] = useState<AppUser | null>(null);
  const [roleDialogValue, setRoleDialogValue] = useState<UserRole>("user");
  const [roleFilter, setRoleFilter] = useState<UserRole | "">("");
  // Status filter removed
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "info" | "warning";
  }>({ open: false, message: "", severity: "success" });
  const showSnack = (
    message: string,
    severity: "success" | "error" | "info" | "warning" = "success"
  ) => setSnackbar({ open: true, message, severity });

  // Sync profile role selection when opening profile dialog
  useEffect(() => {
    if (profileUserIdx !== null) {
      const u = users[profileUserIdx];
      if (u) setProfileRoleValue(u.role as UserRole);
    }
  }, [profileUserIdx, users]);

  const counts = useMemo(
    () => ({
      total: users.length,
      active: users.filter((u) => u.status === "active").length,
    }),
    [users]
  );

  // Build filtered list with original index to safely map to rawUsers even when filters reduce the list
  const filteredUsers = useMemo(() => {
    return users
      .map((u, originalIndex) => ({ u, originalIndex }))
      .filter(({ u }) => {
        if (roleFilter && u.role !== roleFilter) return false;
        // status filter removed
        if (search) {
          const q = search.toLowerCase();
          const composite =
            `${u.firstName} ${u.lastName} ${u.email} ${u.department || ""}`.toLowerCase();
          if (!composite.includes(q)) return false;
        }
        return true;
      });
  }, [users, roleFilter, search]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit() {
    if (!form.firstName || !form.lastName || !form.email) return;
    await addUser(form);
    setOpen(false);
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      role: "user",
      status: "active",
      department: "",
    });
  }

  return (
    <>
      <FusePageSimple
        header={
          <Paper
            square
            elevation={0}
            className="relative isolate overflow-hidden rounded-none"
            sx={(theme) => ({
              borderRadius: 0,
              color: theme.vars.palette.primary.contrastText,
              background: `linear-gradient(115deg, ${theme.vars.palette.primary.dark} 0%, ${theme.vars.palette.primary.main} 55%, ${theme.vars.palette.secondary.main} 120%)`,
              position: "relative",
              "&:before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background:
                  "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 6px)",
                mixBlendMode: "overlay",
                pointerEvents: "none",
              },
              "&:after": {
                content: '""',
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0.15) 40%, rgba(0,0,0,0) 70%)",
                pointerEvents: "none",
              },
              boxShadow:
                "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 8px 24px -12px rgba(0,0,0,0.45)",
              borderBottom: `1px solid ${theme.vars.palette.divider}`,
            })}
          >
            <div className="mx-auto flex w-full max-w-screen-2xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:gap-12 lg:px-16 lg:py-16">
              <div className="flex flex-col gap-4">
                <div>
                  <Typography className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                    {rootMode
                      ? "All Users (Root)"
                      : adminMode
                        ? "All Users (Admin)"
                        : "User Management"}
                  </Typography>
                  <Typography className="mt-2 max-w-xl text-sm leading-relaxed opacity-90">
                    {rootMode
                      ? "Root view of all platform users."
                      : adminMode
                        ? "Admin view of platform users."
                        : "Manage application user accounts, roles, status, and departmental access."}
                  </Typography>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Chip
                    size="small"
                    label={`Total: ${rootMode ? total : counts.total}`}
                    sx={{ bgcolor: "rgba(255,255,255,0.15)", color: "inherit" }}
                  />
                  {process.env.NODE_ENV !== "production" && (
                    <>
                      <Chip
                        size="small"
                        label={`isRoot:${isRoot}`}
                        sx={{
                          bgcolor: "rgba(255,255,255,0.15)",
                          color: "inherit",
                        }}
                      />
                      <Chip
                        size="small"
                        label={`isAdmin:${isAdmin}`}
                        sx={{
                          bgcolor: "rgba(255,255,255,0.15)",
                          color: "inherit",
                        }}
                      />
                      <Chip
                        size="small"
                        label={`mode:${rootMode ? "root" : adminMode ? "admin" : "standard"}`}
                        sx={{
                          bgcolor: "rgba(255,255,255,0.15)",
                          color: "inherit",
                        }}
                      />
                    </>
                  )}
                  <Chip
                    size="small"
                    label={`Active: ${counts.active}`}
                    sx={{ bgcolor: "rgba(16,185,129,0.35)", color: "inherit" }}
                  />
                  {/* Inactive and Suspended chips removed */}
                </div>
              </div>
              {!elevatedMode && (
                <div className="flex items-center gap-3 self-start md:self-auto">
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<FuseSvgIcon>lucide:user-plus</FuseSvgIcon>}
                    onClick={() => setOpen(true)}
                    className="backdrop-blur font-semibold"
                  >
                    Add User
                  </Button>
                </div>
              )}
              {rootMode && isRoot && (
                <div className="flex items-center gap-3 self-start md:self-auto">
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<FuseSvgIcon>lucide:user-plus</FuseSvgIcon>}
                    onClick={() => setRootCreateOpen(true)}
                    className="backdrop-blur font-semibold"
                  >
                    Create User (Root)
                  </Button>
                </div>
              )}
              {adminMode && !rootMode && isAdmin && (
                <div className="flex items-center gap-3 self-start md:self-auto">
                  {/* Optional: Admin create user (using admin endpoint) */}
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<FuseSvgIcon>lucide:user-plus</FuseSvgIcon>}
                    onClick={() => {
                      // Force role to user for admin-created accounts
                      setRootCreate((c) => ({ ...c, role: "user" }));
                      setRootCreateOpen(true);
                    }}
                    className="backdrop-blur font-semibold"
                  >
                    Create User (Admin)
                  </Button>
                </div>
              )}
            </div>
          </Paper>
        }
        content={
          <div className="space-y-20 p-8 pt-16 sm:space-y-28 sm:p-16 lg:p-20">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-end gap-4">
                <TextField
                  label="Search"
                  placeholder="Name, email, department"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  size="small"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <FuseSvgIcon size={18} className="text-textSecondary">
                          lucide:search
                        </FuseSvgIcon>
                      </InputAdornment>
                    ),
                    endAdornment: search ? (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          aria-label="Clear search"
                          onClick={() => setSearch("")}
                        >
                          <FuseSvgIcon size={16}>lucide:x</FuseSvgIcon>
                        </IconButton>
                      </InputAdornment>
                    ) : undefined,
                  }}
                  className="min-w-[220px]"
                />
                <FormControl size="small" className="min-w-[160px]">
                  <InputLabel id="role-filter-label">Role</InputLabel>
                  <Select
                    labelId="role-filter-label"
                    label="Role"
                    value={roleFilter}
                    onChange={(e) =>
                      setRoleFilter(e.target.value as UserRole | "")
                    }
                  >
                    <MenuItem value="">
                      <em>All Roles</em>
                    </MenuItem>
                    {roles.map((r) => (
                      <MenuItem key={r} value={r}>
                        {r}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                {/* Status filter removed */}
                {(search || roleFilter) && (
                  <Button
                    size="small"
                    variant="text"
                    onClick={() => {
                      setSearch("");
                      setRoleFilter("");
                      // status filter removed
                    }}
                  >
                    Reset Filters
                  </Button>
                )}
                <div className="ms-auto flex items-center gap-2 text-sm text-textSecondary">
                  <span>{filteredUsers.length} shown</span>
                  {(search || roleFilter) && (
                    <span className="opacity-60">/ {counts.total} total</span>
                  )}
                </div>
              </div>
            </div>
            <div className="overflow-x-auto rounded border border-divider">
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow className="bg-gray-50 dark:bg-white/5">
                    <TableCell>Name</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Role</TableCell>
                    {!elevatedMode && <TableCell>Status</TableCell>}
                    <TableCell>Department</TableCell>
                    {elevatedMode && <TableCell>Region</TableCell>}
                    <TableCell align="right">
                      {elevatedMode ? "Details" : "Actions"}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredUsers.map(({ u, originalIndex }, rowIdx) => {
                    return (
                      <TableRow key={u.id} hover>
                        <TableCell className="whitespace-nowrap">
                          {u.lastName}, {u.firstName}
                        </TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={u.role}
                            className="capitalize"
                          />
                        </TableCell>
                        {!elevatedMode && (
                          <TableCell>
                            <Chip
                              size="small"
                              color={
                                u.status === "active"
                                  ? "success"
                                  : u.status === "inactive"
                                    ? "default"
                                    : "warning"
                              }
                              label={u.status}
                              className="capitalize"
                            />
                          </TableCell>
                        )}
                        <TableCell>{u.department || "-"}</TableCell>
                        {elevatedMode && (
                          <TableCell>{u.region || "-"}</TableCell>
                        )}
                        <TableCell
                          align="right"
                          className="whitespace-nowrap space-x-2"
                        >
                          <Button
                            size="small"
                            variant="text"
                            onClick={() => setProfileUserIdx(originalIndex)}
                          >
                            Profile
                          </Button>
                          {isRoot && (
                            <>
                              <Button
                                size="small"
                                variant="text"
                                disabled={authUser?.email === u.email}
                                onClick={() => {
                                  setRoleDialogUser(u);
                                  setRoleDialogValue(u.role as UserRole);
                                }}
                              >
                                Update Role
                              </Button>
                            </>
                          )}
                          <Button
                            size="small"
                            variant="text"
                            color="error"
                            onClick={() => removeUserByEmail(u.email)}
                          >
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {filteredUsers.length === 0 && !isLoading && (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="py-12 text-center text-textSecondary"
                      >
                        No users match the current filters.
                      </TableCell>
                    </TableRow>
                  )}
                  {isLoading && (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="py-8 text-center text-textSecondary"
                      >
                        Loading users...
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        }
      />
      <Dialog
        open={profileUserIdx !== null}
        onClose={() => setProfileUserIdx(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>User Profile</DialogTitle>
        <DialogContent dividers>
          {profileUserIdx !== null &&
            (() => {
              // profileUserIdx now refers to original index in users/rawUsers
              const originalIndex = profileUserIdx;
              const u = users[originalIndex];
              if (!u) return null;
              const raw = rootMode ? (rawUsers as any)[originalIndex] : null;
              const username = raw?.username || u.email.split("@")[0];
              const backendRole =
                raw?.role || u.backendRole || `ROLE_${u.role.toUpperCase()}`;
              const simpleRole = backendRole
                .replace(/^ROLE_/, "")
                .toLowerCase();
              function Field({ label, value }: { label: string; value: any }) {
                return (
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium uppercase tracking-wide opacity-70">
                      {label}
                    </span>
                    <span className="text-sm font-medium break-all">
                      {value ?? "—"}
                    </span>
                  </div>
                );
              }
              return (
                <Stack spacing={3} className="text-sm">
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      Identity
                      {isRoot && (
                        <span className="ms-2 text-[11px] font-normal tracking-wide text-textSecondary">
                          (Root can modify role below)
                        </span>
                      )}
                    </Typography>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Username" value={username} />
                      <Field label="Email" value={raw?.email || u.email} />
                      <Field
                        label="First Name"
                        value={raw?.firstName || u.firstName}
                      />
                      <Field
                        label="Last Name"
                        value={raw?.lastName || u.lastName}
                      />
                      <div className="flex flex-col gap-1 sm:col-span-2">
                        <span className="text-xs font-medium uppercase tracking-wide opacity-70">
                          Role
                        </span>
                        {isRoot ? (
                          <div className="flex flex-wrap items-center gap-3">
                            <FormControl size="small" className="min-w-[160px]">
                              <InputLabel id="profile-role-select-label">
                                Role
                              </InputLabel>
                              <Select
                                labelId="profile-role-select-label"
                                label="Role"
                                value={profileRoleValue}
                                onChange={(e) =>
                                  setProfileRoleValue(
                                    e.target.value as UserRole
                                  )
                                }
                                disabled={
                                  authUser?.email === u.email &&
                                  u.role === "root"
                                }
                              >
                                {roles.map((r) => (
                                  <MenuItem
                                    key={r}
                                    value={r}
                                    disabled={
                                      authUser?.email === u.email &&
                                      u.role === "root" &&
                                      r !== "root"
                                    }
                                  >
                                    {r}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                            <Chip
                              size="small"
                              variant="outlined"
                              label={backendRole}
                              className="uppercase"
                            />
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-4">
                            <Chip
                              size="small"
                              label={simpleRole}
                              className="uppercase"
                            />
                            {backendRole && (
                              <Chip
                                size="small"
                                variant="outlined"
                                label={backendRole}
                                className="uppercase"
                              />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </Box>
                  <Divider flexItem />
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      Contact & Location
                    </Typography>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Phone"
                        value={raw?.phoneNumber || u.phone}
                      />
                      <Field label="Region" value={raw?.region || u.region} />
                      <Field
                        label="Department"
                        value={raw?.department || u.department}
                      />
                    </div>
                  </Box>
                  <Divider flexItem />
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      Additional
                    </Typography>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Date of Birth"
                        value={raw?.dateOfBirth || u.dateOfBirth}
                      />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium uppercase tracking-wide opacity-70">
                          Two Factor
                        </span>
                        <Chip
                          size="small"
                          label={
                            (raw?.twoFactorEnabled ?? u.twoFactorEnabled)
                              ? "Enabled"
                              : "Disabled"
                          }
                          color={
                            (raw?.twoFactorEnabled ?? u.twoFactorEnabled)
                              ? "success"
                              : "default"
                          }
                        />
                      </div>
                    </div>
                  </Box>
                  <Divider flexItem />
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      Timestamps
                    </Typography>
                    <Stack spacing={0.75} className="opacity-70 text-xs">
                      <div>
                        <strong>Created:</strong>{" "}
                        {new Date(u.createdAt).toLocaleString()}
                      </div>
                      <div>
                        <strong>Updated:</strong>{" "}
                        {new Date(u.updatedAt).toLocaleString()}
                      </div>
                    </Stack>
                  </Box>
                </Stack>
              );
            })()}
        </DialogContent>
        <DialogActions>
          {profileUserIdx !== null &&
            isRoot &&
            (() => {
              const u = users[profileUserIdx];
              if (!u) return null;
              const changed = profileRoleValue !== u.role;
              return (
                <Button
                  onClick={async () => {
                    try {
                      await updateUserRole(u.email, profileRoleValue);
                      showSnack("Role updated", "success");
                      refetchUsers();
                    } catch (e: any) {
                      showSnack("Failed to update role", "error");
                    } finally {
                      setProfileUserIdx(null);
                    }
                  }}
                  disabled={!changed || updateUserRoleLoading}
                  variant="contained"
                  color="primary"
                >
                  Save Role
                </Button>
              );
            })()}
          <Button onClick={() => setProfileUserIdx(null)}>Close</Button>
        </DialogActions>
      </Dialog>
      {/* Root/Admin create user dialog (reuses root endpoint when root; admin endpoint when admin) */}
      <Dialog
        open={rootCreateOpen}
        onClose={() => setRootCreateOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Create User ({rootMode ? "Root" : adminMode ? "Admin" : ""})
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <TextField
              label="Username"
              value={rootCreate.username}
              onChange={(e) =>
                setRootCreate((c) => ({ ...c, username: e.target.value }))
              }
              fullWidth
              size="small"
            />
            <TextField
              label="Email"
              value={rootCreate.email}
              type="email"
              onChange={(e) =>
                setRootCreate((c) => ({ ...c, email: e.target.value }))
              }
              fullWidth
              size="small"
            />
            <TextField
              label="Password"
              value={rootCreate.password}
              type="password"
              onChange={(e) =>
                setRootCreate((c) => ({ ...c, password: e.target.value }))
              }
              fullWidth
              size="small"
            />
            <TextField
              label="Phone"
              value={rootCreate.phoneNumber}
              onChange={(e) =>
                setRootCreate((c) => ({
                  ...c,
                  phoneNumber: e.target.value.replace(/[^0-9]/g, ""),
                }))
              }
              fullWidth
              size="small"
            />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                label="First Name"
                value={rootCreate.firstName}
                onChange={(e) =>
                  setRootCreate((c) => ({ ...c, firstName: e.target.value }))
                }
                fullWidth
                size="small"
              />
              <TextField
                label="Last Name"
                value={rootCreate.lastName}
                onChange={(e) =>
                  setRootCreate((c) => ({ ...c, lastName: e.target.value }))
                }
                fullWidth
                size="small"
              />
            </Stack>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <FormControl size="small" fullWidth>
                <InputLabel id="root-region-label">Region</InputLabel>
                <Select
                  labelId="root-region-label"
                  label="Region"
                  value={rootCreate.region}
                  onChange={(e) =>
                    setRootCreate((c) => ({ ...c, region: e.target.value }))
                  }
                >
                  {regions.map((r) => (
                    <MenuItem key={r} value={r}>
                      {r}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                label="Department"
                value={rootCreate.department}
                onChange={(e) =>
                  setRootCreate((c) => ({ ...c, department: e.target.value }))
                }
                fullWidth
                size="small"
              />
            </Stack>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                label="Date of Birth (dd-MM-yyyy)"
                value={rootCreate.dateOfBirth}
                onChange={(e) =>
                  setRootCreate((c) => ({ ...c, dateOfBirth: e.target.value }))
                }
                fullWidth
                size="small"
              />
              <FormControl size="small" fullWidth>
                <InputLabel id="root-role-label">Role</InputLabel>
                <Select
                  labelId="root-role-label"
                  label="Role"
                  value={rootCreate.role}
                  onChange={(e) =>
                    setRootCreate((c) => ({
                      ...c,
                      role: e.target.value as UserRole,
                    }))
                  }
                  disabled={adminMode && !rootMode} // admin cannot change role
                >
                  {(rootMode ? roles : ["user"]).map((r) => (
                    <MenuItem key={r} value={r}>
                      {r}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRootCreateOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={async () => {
              const payload = {
                ...rootCreate,
                role: rootCreate.role
                  ? rootCreate.role.startsWith("ROLE_")
                    ? rootCreate.role
                    : `ROLE_${rootCreate.role.toUpperCase()}`
                  : "ROLE_USER",
              } as any;
              try {
                if (rootMode) {
                  await addRootUser(payload);
                } else if (adminMode) {
                  // Force role to ROLE_USER regardless of selection (selection disabled anyway)
                  payload.role = "ROLE_USER";
                  await addAdminUser(payload);
                }
                showSnack("User created", "success");
                setRootCreateOpen(false);
                setRootCreate({
                  username: "",
                  email: "",
                  password: "",
                  phoneNumber: "",
                  firstName: "",
                  lastName: "",
                  region: "",
                  department: "",
                  dateOfBirth: "",
                  role: rootMode ? "admin" : "user",
                });
                refetchUsers();
              } catch (e) {
                showSnack("Failed to create user", "error");
              }
            }}
            disabled={
              !rootCreate.username ||
              !rootCreate.email ||
              !rootCreate.password ||
              !rootCreate.firstName ||
              !rootCreate.lastName ||
              !rootCreate.region
            }
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={!!roleDialogUser}
        onClose={() => setRoleDialogUser(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Update Role</DialogTitle>
        <DialogContent dividers>
          {roleDialogUser && (
            <Stack spacing={2}>
              <Typography variant="body2" className="opacity-70">
                Update role for <strong>{roleDialogUser.email}</strong>
              </Typography>
              <FormControl fullWidth size="small">
                <InputLabel id="change-role-select-label">Role</InputLabel>
                <Select
                  labelId="change-role-select-label"
                  label="Role"
                  value={roleDialogValue}
                  onChange={(e) =>
                    setRoleDialogValue(e.target.value as UserRole)
                  }
                  disabled={
                    roleDialogUser?.email === authUser?.email &&
                    roleDialogUser.role === "root"
                  }
                >
                  {roles.map((r) => (
                    <MenuItem
                      key={r}
                      value={r}
                      disabled={
                        roleDialogUser?.email === authUser?.email &&
                        roleDialogUser.role === "root" &&
                        r !== "root"
                      }
                    >
                      {r}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRoleDialogUser(null)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={
              !roleDialogUser ||
              roleDialogValue === roleDialogUser.role ||
              updateUserRoleLoading
            }
            onClick={async () => {
              const target = roleDialogUser;
              const newRole = roleDialogValue;
              setRoleDialogUser(null); // close immediately
              if (target && newRole !== target.role) {
                try {
                  await updateUserRole(target.email, newRole);
                  showSnack("Role updated", "success");
                  refetchUsers();
                } catch {
                  showSnack("Failed to update role", "error");
                }
              }
            }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{ mt: { xs: 8, sm: 10 } }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
