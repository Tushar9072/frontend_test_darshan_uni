import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {  addReport } from "../hooks/report_api";
import { addPrescription } from "../hooks/prescriptions_api";
import { getDoctorQueue } from "../hooks/doctor_api";
import {
  Box, Typography, Card, CardContent, Chip, CircularProgress, Alert,
  Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions,
  IconButton, Grid,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicationIcon from "@mui/icons-material/Medication";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";


const DoctorQueue = () => {
  const { token } = useAuth();
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [rxDialog, setRxDialog] = useState({ open: false, appointmentId: null });
  const [rxForm, setRxForm] = useState({
    medicines: [{ name: "", dosage: "", duration: "" }],
    notes: "",
  });
  const [rxLoading, setRxLoading] = useState(false);
  const [rxError, setRxError] = useState("");

  const [reportDialog, setReportDialog] = useState({ open: false, appointmentId: null });
  const [reportForm, setReportForm] = useState({ diagnosis: "", testRecommended: "", remarks: "" });
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState("");

  useEffect(() => {
    getDoctorQueue(token)
      .then(setQueue)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

  const addMedicine = () =>
    setRxForm((prev) => ({
      ...prev,
      medicines: [...prev.medicines, { name: "", dosage: "", duration: "" }],
    }));

  const removeMedicine = (i) =>
    setRxForm((prev) => ({
      ...prev,
      medicines: prev.medicines.filter((_, idx) => idx !== i),
    }));

  const updateMedicine = (i, field, value) =>
    setRxForm((prev) => ({
      ...prev,
      medicines: prev.medicines.map((m, idx) => (idx === i ? { ...m, [field]: value } : m)),
    }));

  const handleAddPrescription = async () => {
    if (rxForm.medicines.some((m) => !m.name || !m.dosage || !m.duration)) {
      setRxError("Fill all medicine fields");
      return;
    }
    setRxLoading(true);
    setRxError("");
    try {
      await addPrescription(token, rxDialog.appointmentId, rxForm);
      setSuccess("Prescription added!");
      setRxDialog({ open: false, appointmentId: null });
      setRxForm({ medicines: [{ name: "", dosage: "", duration: "" }], notes: "" });
    } catch (e) {
      setRxError(e.message);
    } finally {
      setRxLoading(false);
    }
  };

  const handleAddReport = async () => {
    if (!reportForm.diagnosis) {
      setReportError("Diagnosis is required");
      return;
    }
    setReportLoading(true);
    setReportError("");
    try {
      await addReport(token, reportDialog.appointmentId, reportForm);
      setSuccess("Report added!");
      setReportDialog({ open: false, appointmentId: null });
      setReportForm({ diagnosis: "", testRecommended: "", remarks: "" });
    } catch (e) {
      setReportError(e.message);
    } finally {
      setReportLoading(false);
    }
  };

  if (loading) return <Box className="flex justify-center mt-20"><CircularProgress /></Box>;

  return (
    <Box>
      <Box className="flex items-center gap-3 mb-6">
        
        <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
          Today's Queue ({queue.length})
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess("")}>
          {success}
        </Alert>
      )}

      {queue.length === 0 && (
        <Box className="text-center mt-16">
          <Typography sx={{ color: "#94a3b8" }}>No patients in today's queue.</Typography>
        </Box>
      )}

      <Grid container spacing={3}>
        {queue.map((q) => (
          <Grid item xs={12} sm={6} md={4} key={q.id}>
            <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid #e2e8f0" }}>
              <CardContent sx={{ p: 3 }}>
                <Box className="flex justify-between items-center mb-3">
                  <Box
                    sx={{
                      width: 40, height: 40, borderRadius: "50%",
                      background: "blue",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#fff", fontWeight: 800, fontSize: 16,
                    }}
                  >
                    {q.tokenNumber}
                  </Box>
                  <Chip
                    label={q.status}
                    size="small"
                    sx={{
                      background: "#f1f5f9",
                      color: "#334155",
                      fontWeight: 600, textTransform: "capitalize", fontSize: 11,
                    }}
                  />
                </Box>

                <Typography sx={{ fontWeight: 700, fontSize: 15, color: "#0f172a", mb: 0.5 }}>
                  {q.patientName}
                </Typography>
                <Typography sx={{ color: "#64748b", fontSize: 12, mb: 3 }}>
                  Appointment #{q.appointmentId}
                </Typography>

                <Box className="flex gap-2">
                  <Button
                    size="small"
                    onClick={() => setRxDialog({ open: true, appointmentId: q.appointmentId })}
                    sx={{
                      flex: 1, borderRadius: 2, textTransform: "none",
                      background: "blue", color: "white",
                      fontSize: 12, fontWeight: 600,
                      "&:hover": { background: "#f3e8ff" , color:"black" },
                    }}
                  >
                    Prescription
                  </Button>
                  <Button
                    size="small"
                    onClick={() => setReportDialog({ open: true, appointmentId: q.appointmentId })}
                    sx={{
                      flex: 1, borderRadius: 2, textTransform: "none",
                      background: "blue", color: "white",
                      fontSize: 12, fontWeight: 600,
                      "&:hover": { background: "#f3e8ff" , color:"black" },
                    }}
                  >
                    Report
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog
        open={rxDialog.open}
        onClose={() => setRxDialog({ open: false, appointmentId: null })}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Add Prescription
          <IconButton
            onClick={() => setRxDialog({ open: false, appointmentId: null })}
            sx={{ position: "absolute", right: 12, top: 12 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {rxError && <Alert severity="error" sx={{ mb: 2 }}>{rxError}</Alert>}
          <Box className="flex flex-col gap-3 mt-2">
            {rxForm.medicines.map((m, i) => (
              <Box key={i} >
                <Box className="flex justify-between items-center mb-2">
                  <Typography sx={{ fontSize: 12, fontWeight: 700 }}>
                    Medicine {i + 1}
                  </Typography>
                  {rxForm.medicines.length > 1 && (
                    <IconButton size="small" onClick={() => removeMedicine(i)}>
                      <DeleteIcon fontSize="small" sx={{ color: "#ef4444" }} />
                    </IconButton>
                  )}
                </Box>
                <Box className="grid grid-cols-3 gap-2">
                  <TextField
                    label="Name" size="small" value={m.name}
                    onChange={(e) => updateMedicine(i, "name", e.target.value)}
                  />
                  <TextField
                    label="Dosage" size="small" value={m.dosage}
                    onChange={(e) => updateMedicine(i, "dosage", e.target.value)}
                    placeholder="500mg"
                  />
                  <TextField
                    label="Duration" size="small" value={m.duration}
                    onChange={(e) => updateMedicine(i, "duration", e.target.value)}
                    placeholder="5 days"
                  />
                </Box>
              </Box>
            ))}
            <Button
              startIcon={<AddIcon />}
              onClick={addMedicine}
              sx={{ alignSelf: "flex-start", textTransform: "none" }}
            >
              Add Medicine
            </Button>
            <TextField
              label="Notes" value={rxForm.notes} multiline rows={2} fullWidth
              onChange={(e) => setRxForm({ ...rxForm, notes: e.target.value })}
              placeholder="e.g. Take after food"
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={handleAddPrescription}
            disabled={rxLoading}
            sx={{
              borderRadius: 2,
              background: "blue",
              color: "#fff", fontWeight: 600, textTransform: "none", px: 3,
            }}
          >
            {rxLoading ? <CircularProgress size={18} sx={{ color: "#fff" }} /> : "Save Prescription"}
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={reportDialog.open}
        onClose={() => setReportDialog({ open: false, appointmentId: null })}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Add Medical Report
          <IconButton
            onClick={() => setReportDialog({ open: false, appointmentId: null })}
            sx={{ position: "absolute", right: 12, top: 12 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {reportError && <Alert severity="error" sx={{ mb: 2 }}>{reportError}</Alert>}
          <Box className="flex flex-col gap-3 mt-2">
            <TextField
              label="Diagnosis *" value={reportForm.diagnosis} fullWidth
              onChange={(e) => setReportForm({ ...reportForm, diagnosis: e.target.value })}
              placeholder="e.g. Viral Fever"
            />
            <TextField
              label="Tests Recommended" value={reportForm.testRecommended} fullWidth
              onChange={(e) => setReportForm({ ...reportForm, testRecommended: e.target.value })}
              placeholder="e.g. Blood Test, CBC"
            />
            <TextField
              label="Remarks" value={reportForm.remarks} multiline rows={2} fullWidth
              onChange={(e) => setReportForm({ ...reportForm, remarks: e.target.value })}
              placeholder="e.g. Rest for 3 days"
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={handleAddReport}
            disabled={reportLoading}
            sx={{
              borderRadius: 2,
              background: "blue",
              color: "#fff", fontWeight: 600, textTransform: "none", px: 3,
            }}
          >
            {reportLoading ? <CircularProgress size={18} sx={{ color: "#fff" }} /> : "Save Report"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DoctorQueue;