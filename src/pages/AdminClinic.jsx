import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getAdminClinic } from "../hooks/admin_api";
import {
  Box, Typography, Card, CardContent, Grid, CircularProgress, Alert, Chip,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import QueueIcon from "@mui/icons-material/Queue";
import BusinessIcon from "@mui/icons-material/Business";

const StatCard = ({ icon, label, value, color }) => (
  <Card
    elevation={0}
    sx={{
      borderRadius: 3,
      border: "1px solid #e2e8f0",
      background: "#fff",
      transition: "box-shadow 0.2s",
      "&:hover": { boxShadow: "0 4px 20px #0001" },
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Box className="flex items-start justify-between">
        <Box>
          <Typography sx={{ color: "#64748b", fontSize: 13, mb: 1 }}>{label}</Typography>
          <Typography sx={{ fontSize: 32, fontWeight: 800, color: "#0f172a" }}>{value ?? "—"}</Typography>
        </Box>
        <Box
          sx={{
            width: 48, height: 48, borderRadius: "14px",
            background: `${color}18`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <Box sx={{ color }}>{icon}</Box>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const AdminClinic = () => {
  const { token } = useAuth();
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAdminClinic(token)
      .then(setClinic)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return <Box className="flex justify-center mt-20"><CircularProgress /></Box>;
  if (error) return <Alert severity="error">{error}</Alert>;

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
        <Box>
          <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>
            {clinic?.name}
          </Typography>
          <Box className="flex items-center gap-2 mt-0.5">
            <Chip
              label={clinic?.code}
              size="small"
              sx={{ background: "#dbeafe", color: "#1d4ed8", fontWeight: 600, fontSize: 11 }}
            />
          </Box>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={4}>
          <StatCard
            label="Total Users"
            value={clinic?.userCount}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            label="Appointments"
            value={clinic?.appointmentCount}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            label="Queue Entries"
            value={clinic?.queueCount}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminClinic;