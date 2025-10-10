import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/Login";

// Warden imports
import WardenLayout from "./pages/warden/WardenLayout";
import WardenDashboard from "./pages/warden/WardenDashboard";
import ServiceRequests from "./pages/warden/ServiceRequests";
import LeaveRequests from "./pages/warden/LeaveRequests";
import WardenBookingRequests from "./pages/warden/WardenBookingRequests";

// Student imports
import StudentLayout from "./pages/student/StudentLayout";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentServiceRequests from "./pages/student/ServiceRequests";
import StudentLeaveRequests from "./pages/student/LeaveRequests";
import StudentOutingRequests from "./pages/student/OutingRequests";
import RoomBooking from "./pages/student/RoomBooking";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/" element={<LoginPage />} />

        {/* Warden Routes */}
        <Route path="/warden" element={<WardenLayout />}>
  <Route index element={<WardenDashboard />} />
  <Route path="dashboard" element={<WardenDashboard />} />
  <Route path="service-requests" element={<ServiceRequests />} />
  <Route path="leave-requests" element={<LeaveRequests />} />
  <Route path="booking-requests" element={<WardenBookingRequests />} />
</Route>

        {/* Student Routes */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="service-requests" element={<StudentServiceRequests />} />
          <Route path="leave-requests" element={<StudentLeaveRequests />} />
          <Route path="outing-requests" element={<StudentOutingRequests />} />
          <Route path="room-booking" element={<RoomBooking />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;
