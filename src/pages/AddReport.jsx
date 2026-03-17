import { useState } from "react";
import {
  Box, Typography, TextField, Button, Paper,
  Alert, CircularProgress
} from "@mui/material";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { useAuth } from "../context/AuthContext";
import { addReport } from "../hooks/report_api";

export default function AddReport() {
  const { token } = useAuth();
  const [appointmentId, setAppointmentId] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [testRecommended, setTestRecommended] = useState("");
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    setSuccess(false);
    if (!appointmentId.trim()) return setError("Appointment ID is required.");
    if (!diagnosis.trim()) return setError("Diagnosis is required.");

    setLoading(true);
    try {
      await addReport(token, appointmentId.trim(), { diagnosis, testRecommended, remarks });
      setSuccess(true);
      setAppointmentId("");
      setDiagnosis("");
      setTestRecommended("");
      setRemarks("");
    } catch (err) {
      setError(err.message || "Failed to add report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", p: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <AssignmentIcon sx={{ color: "primary.main", fontSize: 28 }} />
        <Typography variant="h5" fontWeight={700}>
          Add Report
        </Typography>
      </Box>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(false)}>
          Report added successfully!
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
        <Typography variant="subtitle2" color="text.secondary" mb={1}>
          REPORT DETAILS
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            fullWidth
            label="Diagnosis *"
            placeholder="e.g. Viral fever"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
          />
          <TextField
            fullWidth
            label="Tests Recommended"
            placeholder="e.g. CBC, Blood Sugar"
            value={testRecommended}
            onChange={(e) => setTestRecommended(e.target.value)}
          />
          <TextField
            fullWidth
            label="Remarks"
            placeholder="Additional remarks or observations..."
            multiline
            rows={3}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
        </Box>
      </Paper>

      <Button
        variant="contained"
        size="large"
        fullWidth
        onClick={handleSubmit}
        disabled={loading}
        sx={{ py: 1.5, borderRadius: 2 }}
      >
        {loading ? <CircularProgress size={22} color="inherit" /> : "Submit Report"}
      </Button>
    </Box>
  );
}