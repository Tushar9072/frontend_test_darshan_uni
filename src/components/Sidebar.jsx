import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Drawer, List, ListItem, ListItemIcon, ListItemText,
  ListItemButton, Divider, Avatar, Typography, Box, Tooltip,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MedicationIcon from "@mui/icons-material/Medication";
import AssignmentIcon from "@mui/icons-material/Assignment";
import QueueIcon from "@mui/icons-material/Queue";
import LogoutIcon from "@mui/icons-material/Logout";
import HealingIcon from "@mui/icons-material/Healing";
import NoteAddIcon from "@mui/icons-material/NoteAdd";

const DRAWER_WIDTH = 240;

const roleNavItems = {
  admin: [
    { label: "Clinic Info", path: "/admin/clinic", icon: <DashboardIcon /> },
    { label: "Users", path: "/admin/users", icon: <PeopleIcon /> },
  ],
  patient: [
    { label: "My Appointments", path: "/patient/appointments", icon: <CalendarMonthIcon /> },
    { label: "Book Appointment", path: "/patient/book", icon: <NoteAddIcon /> },
    { label: "Prescriptions", path: "/patient/prescriptions", icon: <MedicationIcon /> },
    { label: "Reports", path: "/patient/reports", icon: <AssignmentIcon /> },
  ],
  receptionist: [
    { label: "Daily Queue", path: "/receptionist/queue", icon: <QueueIcon /> },
  ],
  doctor: [
    { label: "Today's Queue", path: "/doctor/queue", icon: <LocalHospitalIcon /> },
    { label: "Add Prescription", path: "/doctor/prescription", icon: <MedicationIcon /> },
    { label: "Add Report", path: "/doctor/report", icon: <HealingIcon /> },
  ],
};



const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = roleNavItems[user?.role] || [];
  const roleColor =  "#333";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          color: "#e2e8f0",
          borderRight: "none",
        },
      }}
    >
      <Box className="flex items-center gap-2 px-4 py-5 border-b border-slate-700">
        <Box
          sx={{
            width: 36, height: 36, borderRadius: "10px",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <LocalHospitalIcon sx={{ color: "black", fontSize: 20 }} />
        </Box>
        <Box>
          <Typography sx={{ color: "black", fontWeight: 700, fontSize: 14, lineHeight: 1 }}>
            CMS
          </Typography>
          <Typography sx={{ color: "#94a3b8", fontSize: 11, textTransform: "capitalize" }}>
            {user?.clinicName || "Clinic"}
          </Typography>
        </Box>
      </Box>

      <Box className="px-4 py-4 border-b border-slate-700">
        <Box className="flex items-center gap-3">
          <Avatar
            sx={{
              width: 38, height: 38,
              fontSize: 15, fontWeight: 700,
            }}
          >
            {user?.name?.[0]?.toUpperCase()}
          </Avatar>
          <Box>
            <Typography sx={{ color: "black", fontWeight: 600, fontSize: 13, lineHeight: 1.2 }}>
              {user?.name}
            </Typography>
            <Typography
              sx={{
                color: "#38bdf8", fontSize: 11, textTransform: "capitalize",
                fontWeight: 500, mt: 0.3,
              }}
            >
              {user?.role}
            </Typography>
          </Box>
        </Box>
      </Box>

      <List sx={{ px: 1.5, pt: 2, flex: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              component={NavLink}
              to={item.path}
              sx={{
                borderRadius: "10px",
                color:"black",
                "&:hover": {
                  background: "black",
                  color: "white",
                },
              }}
            >
              
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{ fontSize: 13.5, fontWeight: 500 }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box className="px-1.5 pb-4">
        <Divider sx={{ borderColor: "#1e293b", mb: 1 }} />
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: "10px", color: "#f87171",
            "&:hover": { background: "#ff000015" },
          }}
        >
          <ListItemIcon sx={{ color: "#f87171", minWidth: 38 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{ fontSize: 13.5, fontWeight: 500 }}
          />
        </ListItemButton>
      </Box>
    </Drawer>
  );
};

export default Sidebar;