import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./middelware/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";

import AdminClinic from "./pages/AdminClinic";
import AdminUsers from "./pages/AdminUsers";

import MyAppointments from "./pages/MyAppointments";
import BookAppointment from "./pages/BookAppointment";
import MyPrescriptions from "./pages/MyPrescriptions";
import MyReports from "./pages/MyReports";

import DailyQueue from "./pages/DailyQueue";

import DoctorQueue from "./pages/DoctorQueue";
import AddPrescription from "./pages/AddPrescription";
import AddReport from "./pages/AddReport";

const ProtectedLayout = ({ children, roles }) => (
  <ProtectedRoute allowedRoles={roles}>
    <Layout>{children}</Layout>
  </ProtectedRoute>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
 
          <Route
            path="/admin/clinic"
            element={<ProtectedLayout roles={["admin"]}><AdminClinic /></ProtectedLayout>}
          />
          <Route
            path="/admin/users"
            element={<ProtectedLayout roles={["admin"]}><AdminUsers /></ProtectedLayout>}
          />
 
          <Route
            path="/patient/appointments"
            element={<ProtectedLayout roles={["patient"]}><MyAppointments /></ProtectedLayout>}
          />
          <Route
            path="/patient/book"
            element={<ProtectedLayout roles={["patient"]}><BookAppointment /></ProtectedLayout>}
          />
          <Route
            path="/patient/prescriptions"
            element={<ProtectedLayout roles={["patient"]}><MyPrescriptions /></ProtectedLayout>}
          />
          <Route
            path="/patient/reports"
            element={<ProtectedLayout roles={["patient"]}><MyReports /></ProtectedLayout>}
          />
 
          <Route
            path="/receptionist/queue"
            element={<ProtectedLayout roles={["receptionist"]}><DailyQueue /></ProtectedLayout>}
          />
 
          <Route
            path="/doctor/queue"
            element={<ProtectedLayout roles={["doctor"]}><DoctorQueue /></ProtectedLayout>}
          />
          <Route
            path="/doctor/prescription"
            element={<ProtectedLayout roles={["doctor"]}><AddPrescription /></ProtectedLayout>}
          />
          <Route
            path="/doctor/report"
            element={<ProtectedLayout roles={["doctor"]}><AddReport /></ProtectedLayout>}
          />
 
          <Route path="/unauthorized" element={
            <div className="flex items-center justify-center min-h-screen text-gray-500">
              403 — You don't have access to this page.
            </div>
          } />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;