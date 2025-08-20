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
import Icon from "@mui/material/Icon";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Tooltip from "@mui/material/Tooltip";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { useVaccines } from "../api/useVaccines";
import { VaccineItem } from "../api/vaccinesApiService";

export default function VaccinesAppView() {
  const { vaccines, isLoading, addVaccine, updateVaccine, deleteVaccine } =
    useVaccines();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<VaccineItem | null>(null);
  const [form, setForm] = useState({
    name: "",
    code: "",
    manufacturer: "",
    dosesRequired: "",
    description: "",
  });

  function openCreate() {
    setEditing(null);
    setForm({
      name: "",
      code: "",
      manufacturer: "",
      dosesRequired: "",
      description: "",
    });
    setDialogOpen(true);
  }
  function openEdit(v: VaccineItem) {
    setEditing(v);
    setForm({
      name: v.name || "",
      code: v.code || "",
      manufacturer: v.manufacturer || "",
      dosesRequired: v.dosesRequired?.toString() || "",
      description: v.description || "",
    });
    setDialogOpen(true);
  }
  async function handleSave() {
    if (!form.name) return;
    const payload: any = {
      ...form,
      dosesRequired: form.dosesRequired
        ? Number(form.dosesRequired)
        : undefined,
    };
    if (editing) await updateVaccine(editing.id, payload);
    else await addVaccine(payload);
    setDialogOpen(false);
  }

  return (
    <FusePageSimple
      header={
        <Paper
          elevation={0}
          className="p-16 flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
          sx={(t) => ({
            background: t.palette.primary.main,
            color: t.palette.primary.contrastText,
          })}
        >
          <div>
            <Typography className="text-2xl font-bold">
              Vaccines Catalog
            </Typography>
            <Typography variant="body2" className="opacity-80">
              Manage vaccines list
            </Typography>
          </div>
          <Button
            variant="contained"
            color="secondary"
            startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
            onClick={openCreate}
          >
            Add Vaccine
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
                    <TableCell>Code</TableCell>
                    <TableCell>Manufacturer</TableCell>
                    <TableCell>Doses</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {vaccines.map((v) => (
                    <TableRow key={v.id} hover>
                      <TableCell>{v.name}</TableCell>
                      <TableCell>{v.code}</TableCell>
                      <TableCell>{v.manufacturer}</TableCell>
                      <TableCell>{v.dosesRequired ?? "-"}</TableCell>
                      <TableCell>{v.description}</TableCell>
                      <TableCell
                        align="right"
                        className="space-x-8 whitespace-nowrap"
                      >
                        <Button size="small" onClick={() => openEdit(v)}>
                          Edit
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => {
                            if (window.confirm(`Delete vaccine ${v.name}?`))
                              deleteVaccine(v.id);
                          }}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {vaccines.length === 0 && !isLoading && (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="text-center text-textSecondary"
                      >
                        No vaccines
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
