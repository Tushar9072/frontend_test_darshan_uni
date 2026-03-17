import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { bookAppointment } from "../hooks/appointments_api";
import {
  Box, Typography, TextField, Button, Alert, CircularProgress, Card, CardContent,
} from "@mui/material";
import NoteAddIcon from "@mui/icons-material/NoteAdd";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const TIME_SLOTS = [
  "09:00-09:15", "09:15-09:30", "09:30-09:45", "09:45-10:00",
  "10:00-10:15", "10:15-10:30", "10:30-10:45", "10:45-11:00",
  "11:00-11:15", "11:15-11:30", "11:30-11:45", "11:45-12:00",
  "14:00-14:15", "14:15-14:30", "14:30-14:45", "14:45-15:00",
  "15:00-15:15", "15:15-15:30", "15:30-15:45", "15:45-16:00",
];

const today = new Date().toISOString().split("T")[0];

const BookAppointment = () => {
  const { token } = useAuth();
  const [form, setForm] = useState({ appointmentDate: today, timeSlot: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  const handleSubmit = async () => {
    if (!form.appointmentDate || !form.timeSlot) {
      setError("Please select date and time slot");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await bookAppointment(token, form);
      setSuccess(result);
      setForm({ appointmentDate: today, timeSlot: "" });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box className="flex items-center gap-3 mb-6">
        <Box
          sx={{
            width: 44, height: 44, borderRadius: "12px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
        </Box>
        <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
          Book Appointment
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

      {success && (
        <Card elevation={0} sx={{ mb: 3, borderRadius: 3, border: "1px solid #bbf7d0", background: "#f0fdf4" }}>
          <CardContent sx={{ p: 3 }}>
            <Box className="flex items-center gap-2 mb-2">
              <CheckCircleIcon sx={{ color: "#15803d" }} />
              <Typography sx={{ fontWeight: 700, color: "#15803d" }}>Appointment Booked!</Typography>
            </Box>
            <Typography sx={{ color: "#166534", fontSize: 13 }}>
              Date: {success.appointmentDate} · Time: {success.timeSlot}
            </Typography>
            <Typography sx={{ color: "#166534", fontSize: 13 }}>
              Queue Token: <strong>#{success.queueEntry?.tokenNumber}</strong>
            </Typography>
          </CardContent>
        </Card>
      )}

      <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid #e2e8f0", maxWidth: 500 }}>
        <CardContent sx={{ p: 4 }}>
          <Box className="flex flex-col gap-4">
            <TextField
              label="Appointment Date"
              type="date"
              value={form.appointmentDate}
              onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })}
              InputProps={{ inputProps: { min: today } }}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />

            <Box>
              <Typography sx={{ fontSize: 13, fontWeight: 600, color: "#374151", mb: 2 }}>
                Select Time Slot
              </Typography>
              <Box className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <Box
                    key={slot}
                    onClick={() => setForm({ ...form, timeSlot: slot })}
                    sx={{
                      py: 1, px: 1.5, borderRadius: 2, cursor: "pointer",
                      border: form.timeSlot === slot
                        ? "2px solid #1b5e20"
                        : "1px solid #e2e8f0",
                      background: form.timeSlot === slot ? "#519de0" : "#fff",
                      color: form.timeSlot === slot ? "#15803d" : "#374151",
                      fontSize: 12, fontWeight: form.timeSlot === slot ? 700 : 400,
                      textAlign: "center", transition: "all 0.15s",
                      "&:hover": { borderColor: "#519de0", background: "#519de0" },
                    }}
                  >
                    {slot}
                  </Box>
                ))}
              </Box>
            </Box>

            <Button
              onClick={handleSubmit}
              disabled={loading}
              fullWidth
              sx={{
                mt: 1, borderRadius: 2,
                background: "blue",
                color: "#fff", fontWeight: 700, fontSize: 15, py: 1.5,
                textTransform: "none",
                "&:hover": { opacity: 0.9 },
                "&:disabled": { opacity: 0.5 },
              }}
            >
              {loading ? <CircularProgress size={22} sx={{ color: "#fff" }} /> : "Book Appointment"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default BookAppointment;