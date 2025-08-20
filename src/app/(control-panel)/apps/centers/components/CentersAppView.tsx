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
    region: "",
    phone: "",
  });

  function openCreate() {
    setEditing(null);
    setForm({ name: "", address: "", city: "", region: "", phone: "" });
    setDialogOpen(true);
  }
  function openEdit(c: CenterItem) {
    setEditing(c);
    setForm({
      name: c.name || "",
      address: c.address || "",
      city: c.city || "",
      region: c.region || "",
      phone: c.phone || "",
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
                    <TableCell>Region</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {centers.map((c) => (
                    <TableRow key={c.id} hover>
                      <TableCell>{c.name}</TableCell>
                      <TableCell>{c.address}</TableCell>
                      <TableCell>{c.city}</TableCell>
                      <TableCell>{c.region}</TableCell>
                      <TableCell>{c.phone}</TableCell>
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
                        colSpan={6}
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
  );
}
