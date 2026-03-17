import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateQueueStatus } from "../hooks/queue_api";
import {
  Box, Typography, TextField, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Chip, CircularProgress,
  Alert, Select, MenuItem, FormControl, InputLabel,
} from "@mui/material";
import { getDailyQueue } from "../hooks/queue_api";
import QueueIcon from "@mui/icons-material/Queue";
import SearchIcon from "@mui/icons-material/Search";

const STATUS_COLORS = {
  waiting: { bg: "#ffedd5", color: "#c2410c" },
  in_progress: { bg: "#dbeafe", color: "#1d4ed8" },
  done: { bg: "#dcfce7", color: "#15803d" },
  skipped: { bg: "#fef2f2", color: "#b91c1c" },
};

const NEXT_STATUSES = {
  waiting: ["in-progress", "skipped"],
  in_progress: ["done"],
};

const DailyQueue = () => {
  const { token } = useAuth();
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState({});

  const fetchQueue = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getDailyQueue(token, date);
      setQueue(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (queueId, status) => {
    setUpdating((prev) => ({ ...prev, [queueId]: true }));
    try {
      await updateQueueStatus(token, queueId, status);
      setQueue((prev) =>
        prev.map((q) => (q.id === queueId ? { ...q, status } : q))
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setUpdating((prev) => ({ ...prev, [queueId]: false }));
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
        <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>Daily Queue</Typography>
      </Box>

      <Box className="flex items-center gap-3 mb-6">
        <TextField
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          size="small"
          InputLabelProps={{ shrink: true }}
          sx={{ width: 180 }}
        />
        <Button
          startIcon={<SearchIcon />}
          onClick={fetchQueue}
          disabled={loading}
          sx={{
            borderRadius: 2,
            background: "blue",
            color: "#fff", fontWeight: 600, textTransform: "none", px: 3,
            "&:hover": { opacity: 0.9 },
          }}
        >
          Load Queue
        </Button>
        {queue.length > 0 && (
          <Chip
            label={`${queue.length} patients`}
            sx={{ background: "blue", color: "white", fontWeight: 600 }}
          />
        )}
      </Box>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
      {loading && <Box className="flex justify-center mt-16"><CircularProgress /></Box>}

      {!loading && queue.length > 0 && (
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{ borderRadius: 3, border: "1px solid #e2e8f0" }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ background: "#f8fafc" }}>
                {["Token", "Patient", "Phone", "Time Slot", "Status", "Action"].map((h) => (
                  <TableCell key={h} sx={{ fontWeight: 700, color: "#64748b", fontSize: 12 }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {queue.map((q) => (
                <TableRow key={q.id} sx={{ "&:hover": { background: "#f8fafc" } }}>
                  <TableCell>
                    <Box
                      sx={{
                        width: 36, height: 36, borderRadius: "50%",
                        background: "blue",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#fff", fontWeight: 800, fontSize: 14,
                      }}
                    >
                      {q.tokenNumber}
                    </Box>
                  </TableCell>
                  <TableCell sx={{ fontWeight: 600, color: "#0f172a" }}>
                    {q.appointment?.patient?.name}
                  </TableCell>
                  <TableCell sx={{ color: "#64748b", fontSize: 13 }}>
                    {q.appointment?.patient?.phone || "—"}
                  </TableCell>
                  <TableCell sx={{ color: "#64748b", fontSize: 13 }}>
                    {q.appointment?.timeSlot}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={q.status}
                      size="small"
                      sx={{
                        background:  "#f1f5f9",
                        color:  "#334155",
                        fontWeight: 600, fontSize: 11, textTransform: "capitalize",
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    {NEXT_STATUSES[q.status] ? (
                      <Box className="flex gap-2">
                        {NEXT_STATUSES[q.status].map((s) => (
                          <Button
                            key={s}
                            size="small"
                            disabled={updating[q.id]}
                            onClick={() => handleStatusUpdate(q.id, s)}
                            sx={{
                              borderRadius: 1.5, textTransform: "none",
                              fontSize: 12, fontWeight: 600,
                              background: s === "done" ? "#dcfce7" : s === "skipped" ? "#fef2f2" : "#dbeafe",
                              color: s === "done" ? "#15803d" : s === "skipped" ? "#b91c1c" : "#1d4ed8",
                              "&:hover": { opacity: 0.8 },
                            }}
                          >
                            {updating[q.id] ? <CircularProgress size={12} /> : s}
                          </Button>
                        ))}
                      </Box>
                    ) : (
                      <Typography sx={{ color: "#94a3b8", fontSize: 12 }}>—</Typography>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!loading && queue.length === 0 && date && (
        <Box className="text-center mt-16">
          <Typography sx={{ color: "#94a3b8" }}>Click "Load Queue" to fetch today's queue.</Typography>
        </Box>
      )}
    </Box>
  );
};

export default DailyQueue;