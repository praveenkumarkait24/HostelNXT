import React, { useState } from "react";
import AddRequestForm from "../student/AddRequestForm";

const StudentServiceRequests = () => {
  const [serviceRequests, setServiceRequests] = useState([
    { id: 1, date: "2025-10-07", reason: "Room Repair", status: "Completed", technician: "Alex" },
    { id: 2, date: "2025-10-09", reason: "WiFi Issue", status: "Pending", technician: "" },
  ]);

  const handleAddRequest = (newRequest) => {
    setServiceRequests([
      ...serviceRequests,
      { id: Date.now(), ...newRequest, technician: "" },
    ]);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Service Requests</h1>

      {/* Add Request Form */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Add New Service Request</h2>
        <AddRequestForm requestType="Service" onAdd={handleAddRequest} />
      </div>

      {/* Service Requests Table */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">My Requests</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-200">
            <thead className="bg-blue-50">
              <tr>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Service</th>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Date</th>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Reason</th>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Status</th>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Technician</th>
              </tr>
            </thead>
            <tbody>
              {serviceRequests.map((req) => (
                <tr key={req.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 border">{req.type || "Service"}</td>
                  <td className="px-6 py-3 border">{req.date}</td>
                  <td className="px-6 py-3 border">{req.reason}</td>
                  <td
                    className={`px-6 py-3 border font-semibold ${
                      req.status === "Pending"
                        ? "text-yellow-600"
                        : req.status === "Rejected"
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {req.status}
                  </td>
                  <td className="px-6 py-3 border">
                    {req.status === "Completed" ? req.technician : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentServiceRequests;
