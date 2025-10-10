import React, { useState } from "react";
import AddRequestForm from "../student/AddRequestForm";

const StudentOutingRequests = () => {
  const [outingRequests, setOutingRequests] = useState([
    { id: 1, date: "2025-10-06", reason: "Family visit", status: "Approved" },
    { id: 2, date: "2025-10-10", reason: "Medical", status: "Pending" },
  ]);

  const handleAddRequest = (newRequest) => {
    setOutingRequests([...outingRequests, { id: Date.now(), ...newRequest }]);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Outing Requests</h1>

      {/* Add Outing Request Form */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Add New Outing Request</h2>
        <AddRequestForm requestType="Outing" onAdd={handleAddRequest} />
      </div>

      {/* Outing Requests Table */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">My Outing Requests</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-200">
            <thead className="bg-purple-50">
              <tr>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Date</th>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Reason</th>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {outingRequests.map((req) => (
                <tr key={req.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 border">{req.date}</td>
                  <td className="px-6 py-3 border">{req.reason}</td>
                  <td
                    className={`px-6 py-3 border font-semibold ${
                      req.status === "Rejected"
                        ? "text-red-600"
                        : req.status === "Pending"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {req.status}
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

export default StudentOutingRequests;
