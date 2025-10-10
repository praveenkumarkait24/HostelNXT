import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const StudentNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("studentAuth");
    navigate("/");
  };

  // src/components/StudentNavbar.jsx
const navItems = [
  { name: "Dashboard", path: "/student/dashboard" },
  { name: "Service Requests", path: "/student/service-requests" },
  { name: "Leave Requests", path: "/student/leave-requests" },
  { name: "Outing Requests", path: "/student/outing-requests" },
  { name: "Room Booking", path: "/student/room-booking" }, // new page
];


  return (
    <div className="w-64 bg-gradient-to-b from-blue-800 to-blue-900 text-white flex flex-col min-h-screen fixed shadow-lg">
      {/* Logo / Title */}
      <div className="p-6 flex flex-col items-center border-b border-blue-700">
        <h2 className="text-2xl font-bold mb-2">Student Panel</h2>
        <p className="text-sm text-blue-200">Hostel Management</p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 p-4">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
              location.pathname === item.path
                ? "bg-blue-600 font-semibold"
                : "hover:bg-blue-700"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="mt-auto p-4">
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 py-2 rounded-lg font-medium transition-colors duration-200"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default StudentNavbar;
