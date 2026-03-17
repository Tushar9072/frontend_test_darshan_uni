import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyAppointments, getAppointmentById } from "../hooks/appointments_api";
import {
  Box, Typography, Card, CardContent, Chip, CircularProgress, Alert,
  Dialog, DialogTitle, DialogContent, IconButton, Grid, Divider,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";



const MyAppointments = () => {
  const { token } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    getMyAppointments(token)
      .then(setAppointments)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

  const openDetail = async (id) => {
    setDetailLoading(true);
    try {
      const detail = await getAppointmentById(token, id);
      setSelected(detail);
    } catch (e) {
      setError(e.message);
    } finally {
      setDetailLoading(false);
    }
  };

  if (loading) return <Box className="flex justify-center mt-20"><CircularProgress /></Box>;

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
          My Appointments ({appointments.length})
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {appointments.length === 0 && (
        <Box className="text-center mt-16">
          <Typography sx={{ color: "#94a3b8", fontSize: 15 }}>No appointments yet.</Typography>
        </Box>
      )}

      <Grid container spacing={3}>
        {appointments.map((appt) => (
          <Grid item xs={12} sm={6} md={4} key={appt.id}>
            <Card
              elevation={0}
              onClick={() => openDetail(appt.id)}
              sx={{
                borderRadius: 3, border: "1px solid #e2e8f0", cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": { boxShadow: "0 4px 20px #0002", transform: "translateY(-2px)" },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box className="flex justify-between items-start mb-3">
                  <Chip
                    label={appt.status}
                    size="small"
                    sx={{
                      background: "#f1f5f9",
                      color: "#334155",
                      fontWeight: 600, fontSize: 11, textTransform: "capitalize",
                    }}
                  />
                  <Typography sx={{ color: "#94a3b8", fontSize: 12 }}>#{appt.id}</Typography>
                </Box>

                <Box className="flex items-center gap-2 mb-2">
                  <Typography sx={{ color: "#0f172a", fontWeight: 600, fontSize: 14 }}>
                    {appt.appointmentDate}
                  </Typography>
                </Box>
                <Box className="flex items-center gap-2 mb-3">
                  <Typography sx={{ color: "#64748b", fontSize: 13 }}>{appt.timeSlot}</Typography>
                </Box>

                {appt.queueEntry && (
                  <Box
                    sx={{
                      background: "#f8fafc", borderRadius: 2, p: 1.5,
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <Typography sx={{ color: "#64748b", fontSize: 12 }}>
                      Queue Token:{" "}
                      <span style={{ fontWeight: 700, color: "#0f172a" }}>
                        #{appt.queueEntry.tokenNumber}
                      </span>
                    </Typography>
                    <Typography sx={{ color: "#64748b", fontSize: 12, mt: 0.3 }}>
                      Queue Status:{" "}
                      <span style={{ textTransform: "capitalize", fontWeight: 600 }}>
                        {appt.queueEntry.status}
                      </span>
                    </Typography>
                  </Box>
                )}

                <Typography sx={{ color: "#38bdf8", fontSize: 12, mt: 2, textAlign: "right" }}>
                  Click for details →
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Appointment Details
          <IconButton
            onClick={() => setSelected(null)}
            sx={{ position: "absolute", right: 12, top: 12 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {detailLoading ? (
            <Box className="flex justify-center py-8"><CircularProgress /></Box>
          ) : selected ? (
            <Box>
              <Box className="grid grid-cols-2 gap-3 mb-4">
                <Box>
                  <Typography sx={{ color: "#64748b", fontSize: 12 }}>Date</Typography>
                  <Typography sx={{ fontWeight: 600 }}>{selected.appointmentDate}</Typography>
                </Box>
                <Box>
                  <Typography sx={{ color: "#64748b", fontSize: 12 }}>Time</Typography>
                  <Typography sx={{ fontWeight: 600 }}>{selected.timeSlot}</Typography>
                </Box>
                <Box>
                  <Typography sx={{ color: "#64748b", fontSize: 12 }}>Status</Typography>
                  <Chip
                    label={selected.status}
                    size="small"
                    sx={{
                      background:  "#f1f5f9",
                      color: "#334155",
                      fontWeight: 600, textTransform: "capitalize",
                    }}
                  />
                </Box>
              </Box>

              {selected.prescription && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Box className="flex items-center gap-2 mb-3">
                    <Typography sx={{ fontWeight: 700 }}>Prescription</Typography>
                  </Box>
                  {selected.prescription.medicines?.map((m, i) => (
                    <Box
                      key={i}
                    >
                      <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{m.name}</Typography>
                      <Typography sx={{ color: "#64748b", fontSize: 13 }}>
                        {m.dosage} · {m.duration}
                      </Typography>
                    </Box>
                  ))}
                  {selected.prescription.notes && (
                    <Typography>
                      Notes: {selected.prescription.notes}
                    </Typography>
                  )}
                </>
              )}

              {selected.report && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Typography sx={{ fontWeight: 700, mb: 2 }}>Medical Report</Typography>
                  <Box >
                    <Typography sx={{ fontSize: 13, mb: 1 }}>
                      <strong>Diagnosis:</strong> {selected.report.diagnosis}
                    </Typography>
                    {selected.report.testRecommended && (
                      <Typography sx={{ fontSize: 13, mb: 1 }}>
                        <strong>Tests:</strong> {selected.report.testRecommended}
                      </Typography>
                    )}
                    {selected.report.remarks && (
                      <Typography sx={{ fontSize: 13 }}>
                        <strong>Remarks:</strong> {selected.report.remarks}
                      </Typography>
                    )}
                  </Box>
                </>
              )}
            </Box>
          ) : null}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default MyAppointments;