import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyReports } from "../hooks/report_api";
import {
  Box, Typography, Card, CardContent, CircularProgress, Alert, Grid,
} from "@mui/material";
import AssignmentIcon from "@mui/icons-material/Assignment";
import ScienceIcon from "@mui/icons-material/Science";

const MyReports = () => {
  const { token } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyReports(token)
      .then(setReports)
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
          My Reports ({reports.length})
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {reports.length === 0 && (
        <Box className="text-center mt-16">
          <Typography sx={{ color: "#94a3b8" }}>No reports yet.</Typography>
        </Box>
      )}

      <Grid container spacing={3}>
        {reports.map((r) => (
          <Grid item xs={12} sm={6} key={r.id}>
            <Card elevation={0} sx={{ borderRadius: 3, border: "1px solid #e2e8f0" }}>
              <CardContent sx={{ p: 3 }}>
                <Box className="flex flex-col justify-between mb-3">
                  <Typography sx={{ color: "#64748b", fontSize: 12 }}>
                    {r.appointment?.appointmentDate}
                  </Typography>
                  <Typography sx={{ color: "#94a3b8", fontSize: 12 }}>Dr. {r.doctor?.name}</Typography>
                </Box>

                <Box sx={{}}>
                  <Typography sx={{ color: "#64748b", fontSize: 11, mb: 0.5 }}>DIAGNOSIS</Typography>
                  <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 15 }}>
                    {r.diagnosis}
                  </Typography>
                </Box>

                {r.testRecommended && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
                    <Box>
                      <Typography sx={{ color: "#64748b", fontSize: 11 }}>Tests Recommended</Typography>
                      <Typography sx={{ fontWeight: 600, fontSize: 13, color: "#0f172a" }}>
                        {r.testRecommended}
                      </Typography>
                    </Box>
                  </Box>
                )}

                {r.remarks && (
                  <Typography sx={{ color: "#64748b", fontSize: 13, mt: 1 }}>
                    Remarks: {r.remarks}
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

export default MyReports;