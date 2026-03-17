import { useState } from "react";
import {
  Box, Typography, TextField, Button, Paper, IconButton,
  Divider, Alert, CircularProgress, Chip
} from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import MedicationIcon from "@mui/icons-material/Medication";
import { useAuth } from "../context/AuthContext";
import { addPrescription } from "../hooks/prescriptions_api";

const emptyMedicine = { name: "", dosage: "", duration: "" };

export default function AddPrescription() {
  const { token } = useAuth();
  const [appointmentId, setAppointmentId] = useState("");
  const [medicines, setMedicines] = useState([{ ...emptyMedicine }]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleMedicineChange = (index, field, value) => {
    setMedicines((prev) =>
      prev.map((m, i) => (i === index ? { ...m, [field]: value } : m))
    );
  };

  const addMedicine = () => setMedicines((prev) => [...prev, { ...emptyMedicine }]);

  const removeMedicine = (index) =>
    setMedicines((prev) => prev.filter((_, i) => i !== index));

  const handleSubmit = async () => {
    setError("");
    setSuccess(false);
    if (!appointmentId.trim()) return setError("Appointment ID is required.");
    if (medicines.some((m) => !m.name || !m.dosage || !m.duration))
      return setError("Please fill all medicine fields.");

    setLoading(true);
    try {
      await addPrescription(token, appointmentId.trim(), { medicines, notes });
      setSuccess(true);
      setAppointmentId("");
      setMedicines([{ ...emptyMedicine }]);
      setNotes("");
    } catch (err) {
      setError(err.message || "Failed to add prescription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", p: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <MedicationIcon sx={{ color: "primary.main", fontSize: 28 }} />
        <Typography variant="h5" fontWeight={700}>
          Add Prescription
        </Typography>
      </Box>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(false)}>
          Prescription added successfully!
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2, mb: 3 }}>
        <Typography variant="subtitle2" color="text.secondary" mb={1}>
          APPOINTMENT ID
        </Typography>
        <TextField
          fullWidth
          size="small"
          placeholder="Enter appointment ID"
          value={appointmentId}
          onChange={(e) => setAppointmentId(e.target.value)}
        />
      </Paper>

      <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2, mb: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            MEDICINES
          </Typography>
          <Chip
            label={`${medicines.length} medicine${medicines.length !== 1 ? "s" : ""}`}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Box>

        {medicines.map((med, index) => (
          <Box key={index}>
            {index > 0 && <Divider sx={{ my: 2 }} />}
            <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
              <Box sx={{ flex: 1, display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 1.5 }}>
                <TextField
                  size="small"
                  label="Medicine Name"
                  placeholder="e.g. Paracetamol"
                  value={med.name}
                  onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                />
                <TextField
                  size="small"
                  label="Dosage"
                  placeholder="e.g. 500mg"
                  value={med.dosage}
                  onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
                />
                <TextField
                  size="small"
                  label="Duration"
                  placeholder="e.g. 5 days"
                  value={med.duration}
                  onChange={(e) => handleMedicineChange(index, "duration", e.target.value)}
                />
              </Box>
              <IconButton
                color="error"
                onClick={() => removeMedicine(index)}
                disabled={medicines.length === 1}
                size="small"
                sx={{ mt: 0.5 }}
              >
                <RemoveCircleOutlineIcon />
              </IconButton>
            </Box>
          </Box>
        ))}

        <Button
          startIcon={<AddCircleOutlineIcon />}
          onClick={addMedicine}
          size="small"
          sx={{ mt: 2 }}
          variant="outlined"
        >
          Add Medicine
        </Button>
      </Paper>

      <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider", borderRadius: 2, mb: 3 }}>
        <Typography variant="subtitle2" color="text.secondary" mb={1}>
          NOTES (OPTIONAL)
        </Typography>
        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder="Additional instructions or notes for the patient..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </Paper>

      <Button
        variant="contained"
        size="large"
        fullWidth
        onClick={handleSubmit}
        disabled={loading}
        sx={{ py: 1.5, borderRadius: 2 }}
      >
        {loading ? <CircularProgress size={22} color="inherit" /> : "Submit Prescription"}
      </Button>
    </Box>
  );
}