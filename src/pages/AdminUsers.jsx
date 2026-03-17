import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getAdminUsers, createAdminUser } from "../hooks/admin_api";
import {
  Box, Typography, Button, TextField, Select, MenuItem, FormControl, InputLabel,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Dialog, DialogTitle, DialogContent, DialogActions, Chip, CircularProgress,
  Alert, IconButton,
} from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import CloseIcon from "@mui/icons-material/Close";



const AdminUsers = () => {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [open, setOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: "patient", phone: "",
  });
  const [formError, setFormError] = useState("");

  const loadUsers = () => {
    setLoading(true);
    getAdminUsers(token)
      .then(setUsers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadUsers(); }, [token]);

  const handleCreate = async () => {
    if (!form.name || !form.email || !form.password || !form.role) {
      setFormError("All fields are required");
      return;
    }
    setCreating(true);
    setFormError("");
    try {
      await createAdminUser(token, form);
      setSuccess("User created successfully!");
      setOpen(false);
      setForm({ name: "", email: "", password: "", role: "patient", phone: "" });
      loadUsers();
    } catch (e) {
      setFormError(e.message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <Box>
      <Box className="flex items-center justify-between mb-6">
        <Box className="flex items-center gap-3">
          <Box
            sx={{
              width: 44, height: 44, borderRadius: "12px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
          </Box>
          <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
            Users ({users.length})
          </Typography>
        </Box>
        <Button
          startIcon={<PersonAddIcon />}
          onClick={() => setOpen(true)}
          sx={{
            borderRadius: 2, background: "blue",
            color: "#fff", fontWeight: 600, px: 3, py: 1.2,
            "&:hover": { opacity: 0.9 },
          }}
        >
          Add User
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess("")}>{success}</Alert>}

      {loading ? (
        <Box className="flex justify-center mt-16"><CircularProgress /></Box>
      ) : (
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{ borderRadius: 3, border: "1px solid #e2e8f0" }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ background: "#f8fafc" }}>
                {["Name", "Email", "Role", "Phone", "Created"].map((h) => (
                  <TableCell key={h} sx={{ fontWeight: 700, color: "#64748b", fontSize: 12 }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id} sx={{ "&:hover": { background: "#f8fafc" } }}>
                  <TableCell sx={{ fontWeight: 600, color: "#0f172a" }}>{u.name}</TableCell>
                  <TableCell sx={{ color: "#64748b", fontSize: 13 }}>{u.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={u.role}
                      size="small"
                      sx={{
                        background: "#f1f5f9",
                        color: "#334155",
                        fontWeight: 600, fontSize: 11,
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: "#64748b", fontSize: 13 }}>{u.phone || "—"}</TableCell>
                  <TableCell sx={{ color: "#94a3b8", fontSize: 12 }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Create New User
          <IconButton
            onClick={() => setOpen(false)}
            sx={{ position: "absolute", right: 12, top: 12 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {formError && <Alert severity="error" sx={{ mb: 2, mt: 1 }}>{formError}</Alert>}
          <Box className="flex flex-col gap-4 mt-2">
            <TextField
              label="Full Name" value={form.name} fullWidth
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <TextField
              label="Email" type="email" value={form.email} fullWidth
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <TextField
              label="Password" type="password" value={form.password} fullWidth
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <TextField
              label="Phone" value={form.phone} fullWidth
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <Select
                value={form.role}
                label="Role"
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <MenuItem value="receptionist">Receptionist</MenuItem>
                <MenuItem value="doctor">Doctor</MenuItem>
                <MenuItem value="patient">Patient</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setOpen(false)} sx={{ textTransform: "none" }}>
            Cancel
          </Button>
          <Button
            onClick={handleCreate}
            disabled={creating}
            sx={{
              borderRadius: 2,
              background: "linear-gradient(135deg, #0d47a1, #38bdf8)",
              color: "#fff", fontWeight: 600, textTransform: "none", px: 3,
              "&:hover": { opacity: 0.9 },
              "&:disabled": { opacity: 0.5 },
            }}
          >
            {creating ? <CircularProgress size={18} sx={{ color: "#fff" }} /> : "Create User"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminUsers;