import { useState } from "react";
import FusePageSimple from "@fuse/core/FusePageSimple";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { useCenters } from "../api/useCenters";
import { CenterItem } from "../api/centersApiService";

export default function CentersAppView() {
  const { centers, isLoading, addCenter, updateCenter, deleteCenter } =
    useCenters();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<CenterItem | null>(null);
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    country: "",
    region: "",
    phone: "",
    email: "",
  });

  function openCreate() {
    setEditing(null);
    setForm({
      name: "",
      address: "",
      city: "",
      country: "",
      region: "",
      phone: "",
      email: "",
    });
    setDialogOpen(true);
  }
  function openEdit(c: CenterItem) {
    setEditing(c);
    setForm({
      name: c.name || "",
      address: c.address || "",
      city: c.city || "",
      country: c.country || "",
      region: c.region || "",
      phone: c.phone || "",
      email: c.email || "",
    });
    setDialogOpen(true);
  }
  async function handleSave() {
    if (!form.name) return;
    if (editing) await updateCenter(editing.id, form);
    else await addCenter(form);
    setDialogOpen(false);
  }

  return (
    <>
      <FusePageSimple
        header={
          <Paper
            elevation={0}
            className="p-16 flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
            sx={(t) => ({
              background: t.palette.secondary.main,
              color: t.palette.secondary.contrastText,
            })}
          >
            <div>
              <Typography className="text-2xl font-bold">
                Centers Catalog
              </Typography>
              <Typography variant="body2" className="opacity-80">
                Manage vaccination centers
              </Typography>
            </div>
            <Button
              variant="contained"
              color="primary"
              startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
              onClick={openCreate}
            >
              Add Center
            </Button>
          </Paper>
        }
        content={
          <div className="p-24 space-y-24">
            <Paper className="p-16">
              {isLoading ? (
                <div>Loading...</div>
              ) : (
                <Table size="small" stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Address</TableCell>
                      <TableCell>City</TableCell>
                      <TableCell className="hidden sm:table-cell">
                        Country
                      </TableCell>
                      <TableCell>Region</TableCell>
                      <TableCell>Phone</TableCell>
                      <TableCell className="hidden md:table-cell">
                        Email
                      </TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {centers.map((c) => (
                      <TableRow key={c.id} hover>
                        <TableCell>{c.name}</TableCell>
                        <TableCell>{c.address}</TableCell>
                        <TableCell>{c.city}</TableCell>
                        <TableCell className="hidden sm:table-cell">
                          {c.country}
                        </TableCell>
                        <TableCell>{c.region}</TableCell>
                        <TableCell>{c.phone}</TableCell>
                        <TableCell className="hidden md:table-cell">
                          {c.email}
                        </TableCell>
                        <TableCell
                          align="right"
                          className="space-x-8 whitespace-nowrap"
                        >
                          <Button size="small" onClick={() => openEdit(c)}>
                            Edit
                          </Button>
                          <Button
                            size="small"
                            color="error"
                            onClick={() => {
                              if (window.confirm(`Delete center ${c.name}?`))
                                deleteCenter(c.id);
                            }}
                          >
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {centers.length === 0 && !isLoading && (
                      <TableRow>
                        <TableCell
                          colSpan={8}
                          className="text-center text-textSecondary"
                        >
                          No centers
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
            </Paper>
          </div>
        }
      />
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>{editing ? "Edit Center" : "Add Center"}</DialogTitle>
        <DialogContent dividers className="space-y-16 pt-16">
          <Stack spacing={2}>
            <TextField
              label="Name"
              value={form.name}
              required
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              autoFocus
            />
            <TextField
              label="Address"
              value={form.address}
              onChange={(e) =>
                setForm((f) => ({ ...f, address: e.target.value }))
              }
            />
            <TextField
              label="City"
              value={form.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            />
            <TextField
              label="Country"
              value={form.country}
              onChange={(e) =>
                setForm((f) => ({ ...f, country: e.target.value }))
              }
            />
            <TextField
              label="Region"
              value={form.region}
              onChange={(e) =>
                setForm((f) => ({ ...f, region: e.target.value }))
              }
            />
            <TextField
              label="Phone"
              value={form.phone}
              onChange={(e) =>
                setForm((f) => ({ ...f, phone: e.target.value }))
              }
            />
            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!form.name}
            onClick={handleSave}
          >
            {editing ? "Save" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
