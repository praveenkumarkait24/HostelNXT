import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiHome, FiSettings, FiFileText, FiLogOut } from "react-icons/fi";

const WardenNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("wardenAuth");
    navigate("/");
  };

  const navItems = [
  { name: "Dashboard", path: "/warden/dashboard" },
  { name: "Service Requests", path: "/warden/service-requests" },
  { name: "Leave Requests", path: "/warden/leave-requests" },
  { name: "Booking Requests", path: "/warden/booking-requests" }, // NEW
];


  return (
    <div className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white flex flex-col min-h-screen fixed">
      {/* Logo / Title */}
      <div className="p-6 flex flex-col items-center border-b border-blue-700">
        <h2 className="text-2xl font-bold mb-2">Warden Panel</h2>
        <span className="text-sm text-gray-300">Hostel Management</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col flex-1 p-4 gap-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center px-4 py-3 rounded hover:bg-blue-700 transition-colors ${
              location.pathname === item.path ? "bg-blue-700" : ""
            }`}
          >
            <span className="mr-3 text-lg">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-700">
        <button
          onClick={handleLogout}
          className="flex items-center justify-center w-full bg-red-600 hover:bg-red-700 py-2 rounded transition-colors"
        >
          <FiLogOut className="mr-2" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default WardenNavbar;
