import { Box } from "@mui/material";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      <Sidebar />
      <Box
        component="main"
        sx={{ flex: 1, p: 4, overflow: "auto" }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;