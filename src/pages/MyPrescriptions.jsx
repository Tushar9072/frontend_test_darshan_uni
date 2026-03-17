import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyPrescriptions } from "../hooks/prescriptions_api";
import {
  Box, Typography, Card, CardContent, Chip, CircularProgress, Alert, Grid,
} from "@mui/material";
import MedicationIcon from "@mui/icons-material/Medication";
import LocalPharmacyIcon from "@mui/icons-material/LocalPharmacy";

const MyPrescriptions = () => {
  const { token } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyPrescriptions(token)
      .then(setPrescriptions)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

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
          My Prescriptions ({prescriptions.length})
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {prescriptions.length === 0 && (
        <Box className="text-center mt-16">
          <Typography sx={{ color: "#94a3b8" }}>No prescriptions yet.</Typography>
        </Box>
      )}

      <Grid container spacing={3}>
        {prescriptions.map((p) => (
          <Grid item xs={12} sm={6} key={p.id}>
            <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid #e2e8f0" }}>
              <CardContent sx={{ p: 3 }}>
                <Box className="flex flex-col justify-between items-start mb-3">
                  <Typography sx={{ color: "#64748b", fontSize: 12 }}>
                    {p.appointment?.appointmentDate}
                  </Typography>
                 
                  <Typography sx={{ color: "#94a3b8", fontSize: 12 }}>Dr. {p.doctor?.name}</Typography>
                </Box>

                {p.medicines?.map((m, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "flex", alignItems: "center", gap: 2,
                    }}
                  >
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>
                        {m.name}
                      </Typography>
                      <Typography sx={{ color: "#64748b", fontSize: 12 }}>
                        {m.dosage} · {m.duration}
                      </Typography>
                    </Box>
                  </Box>
                ))}

                {p.notes && (
                  <Typography sx={{ color: "#64748b", fontSize: 13, mt: 1.5 }}>
                    Note :- {p.notes}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default MyPrescriptions;