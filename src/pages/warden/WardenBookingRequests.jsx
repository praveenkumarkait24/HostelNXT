import React, { useState } from "react";

const WardenBookingRequests = () => {
  const [requests, setRequests] = useState([
    {
      id: 1,
      student: "John",
      teamName: "Team Alpha",
      room: "Room 101",
      status: "Pending",
      reason: "",
    },
    {
      id: 2,
      student: "Arun",
      teamName: "Team Beta",
      room: "Room 202",
      status: "Pending",
      reason: "",
    },
  ]);

  const handleAction = (id, action) => {
    if (action === "Rejected") {
      const reason = prompt("Please enter reason for rejection:");
      if (!reason || reason.trim() === "") {
        alert("Rejection reason is required!");
        return;
      }
      setRequests((prev) =>
        prev.map((req) =>
          req.id === id ? { ...req, status: action, reason } : req
        )
      );
    } else {
      setRequests((prev) =>
        prev.map((req) => (req.id === id ? { ...req, status: action, reason: "" } : req))
      );
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Booking Requests</h1>

      {requests.length === 0 && (
        <p className="text-gray-600">No booking requests yet.</p>
      )}

      {requests.map((req) => (
        <div
          key={req.id}
          className="bg-white shadow-lg rounded-lg p-6 mb-4 border"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <p>
                <strong>Student:</strong> {req.student}
              </p>
              <p>
                <strong>Team:</strong> {req.teamName}
              </p>
              <p>
                <strong>Room:</strong> {req.room}
              </p>

              {/* Rejection reason below Room number */}
              {req.status === "Rejected" && req.reason && (
                <p className="mt-1 text-red-600">
                  <strong>Reason:</strong> {req.reason}
                </p>
              )}
            </div>
            <div>
              <strong>Status:</strong>{" "}
              <span
                className={`font-semibold ${
                  req.status === "Approved"
                    ? "text-green-600"
                    : req.status === "Rejected"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {req.status}
              </span>
            </div>
          </div>

          {req.status === "Pending" && (
            <div className="flex items-center gap-4 mt-3">
              <button
                onClick={() => handleAction(req.id, "Approved")}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Accept
              </button>
              <button
                onClick={() => handleAction(req.id, "Rejected")}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Reject
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default WardenBookingRequests;
