import { useMemo, useState } from "react";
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
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import Select from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import IconButton from "@mui/material/IconButton";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { useUsers } from "../api/useUsers";
import { NewAppUser, UserRole, UserStatus } from "../types/User";

const roles: UserRole[] = ["admin", "staff", "nurse", "doctor", "viewer"];
const statuses: UserStatus[] = ["active", "inactive", "suspended"];

export default function UsersAppView() {
  const { users, addUser, updateUser, removeUser, isLoading } = useUsers();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<NewAppUser>({
    firstName: "",
    lastName: "",
    email: "",
    role: "viewer",
    status: "active",
    department: "",
  });
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "">("");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "">("");

  const counts = useMemo(
    () => ({
      total: users.length,
      active: users.filter((u) => u.status === "active").length,
      inactive: users.filter((u) => u.status === "inactive").length,
      suspended: users.filter((u) => u.status === "suspended").length,
    }),
    [users]
  );

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (roleFilter && u.role !== roleFilter) return false;
      if (statusFilter && u.status !== statusFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        const composite =
          `${u.firstName} ${u.lastName} ${u.lastName} ${u.email} ${u.department || ""}`.toLowerCase();
        if (!composite.includes(q)) return false;
      }
      return true;
    });
  }, [users, roleFilter, statusFilter, search]);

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
      role: "viewer",
      status: "active",
      department: "",
    });
  }

  return (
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
                  User Management
                </Typography>
                <Typography className="mt-2 max-w-xl text-sm leading-relaxed opacity-90">
                  Manage application user accounts, roles, status, and
                  departmental access.
                </Typography>
              </div>
              <div className="flex flex-wrap gap-2">
                <Chip
                  size="small"
                  label={`Total: ${counts.total}`}
                  sx={{ bgcolor: "rgba(255,255,255,0.15)", color: "inherit" }}
                />
                <Chip
                  size="small"
                  label={`Active: ${counts.active}`}
                  sx={{ bgcolor: "rgba(16,185,129,0.35)", color: "inherit" }}
                />
                <Chip
                  size="small"
                  label={`Inactive: ${counts.inactive}`}
                  sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "inherit" }}
                />
                <Chip
                  size="small"
                  label={`Suspended: ${counts.suspended}`}
                  sx={{ bgcolor: "rgba(251,191,36,0.35)", color: "inherit" }}
                />
              </div>
            </div>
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
              <FormControl size="small" className="min-w-[170px]">
                <InputLabel id="status-filter-label">Status</InputLabel>
                <Select
                  labelId="status-filter-label"
                  label="Status"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as UserStatus | "")
                  }
                >
                  <MenuItem value="">
                    <em>All Statuses</em>
                  </MenuItem>
                  {statuses.map((s) => (
                    <MenuItem key={s} value={s}>
                      {s}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {(search || roleFilter || statusFilter) && (
                <Button
                  size="small"
                  variant="text"
                  onClick={() => {
                    setSearch("");
                    setRoleFilter("");
                    setStatusFilter("");
                  }}
                >
                  Reset Filters
                </Button>
              )}
              <div className="ms-auto flex items-center gap-2 text-sm text-textSecondary">
                <span>{filteredUsers.length} shown</span>
                {(search || roleFilter || statusFilter) && (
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
                  <TableCell>Status</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUsers.map((u) => (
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
                    <TableCell>{u.department || "-"}</TableCell>
                    <TableCell
                      align="right"
                      className="space-x-1 whitespace-nowrap"
                    >
                      <Button
                        size="small"
                        variant="text"
                        onClick={() =>
                          updateUser(u.id, {
                            status:
                              u.status === "active" ? "inactive" : "active",
                          })
                        }
                      >
                        {u.status === "active" ? "Deactivate" : "Activate"}
                      </Button>
                      <Button
                        size="small"
                        variant="text"
                        color="error"
                        onClick={() => removeUser(u.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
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
  );
}
