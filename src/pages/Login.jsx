import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Box, TextField, Button, Typography, Alert, CircularProgress, Paper,
} from "@mui/material";

const roleDefaultRoutes = {
  admin: "/admin/clinic",
  patient: "/patient/appointments",
  receptionist: "/receptionist/queue",
  doctor: "/doctor/queue",
};

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const user = await login(form.email, form.password);
      navigate(roleDefaultRoutes[user.role] || "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 420,
          p: 5,
          borderRadius: 4,
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Box className="flex flex-col items-center mb-8">
         
          <Typography
            sx={{ color: "black", fontWeight: 800, fontSize: 26, letterSpacing: -0.5 }}
          >
            Clinic Queue
          </Typography>
          <Typography sx={{ color: "black", fontSize: 14, mt: 0.5 }}>
            Sign in to your clinic portal
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <Box className="flex flex-col gap-4">
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            sx={{
              
            }}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            fullWidth
            variant="outlined"
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            sx={{
              
            }}
          />

          <Button
            onClick={handleSubmit}
            disabled={loading}
            fullWidth
            size="large"
            sx={{
              mt: 1,
              borderRadius: 2,
              background:"blue",
              color: "white",
              fontWeight: 700,
              fontSize: 15,
              py: 1.5,
              textTransform: "none",
             
            }}
          >
            {loading ? <CircularProgress size={22} sx={{ color: "#fff" }} /> : "Sign In"}
          </Button>
        </Box>

      </Paper>
    </Box>
  );
};

export default Login;