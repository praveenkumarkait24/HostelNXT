import React from "react";
import { Outlet } from "react-router-dom";
import WardenNavbar from "../warden/WardenNavbar";

const WardenLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* LEFT NAVBAR */}
      <WardenNavbar />

      {/* PAGE CONTENT */}
      <div className="flex-1 ml-60 p-6 bg-gray-100 min-h-screen">
        <Outlet />
      </div>
    </div>
  );
};

export default WardenLayout;
