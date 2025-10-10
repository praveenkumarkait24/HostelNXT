import React, { useState } from "react";
import { Card, CardContent, Typography, Divider, Button, TextField } from "@mui/material";
import WardenSidebar from "../warden/WardenNavbar";

const LeaveRequests = () => {
  const [requests, setRequests] = useState([
    { id: 1, student: "Alice", reason: "Medical emergency", status: "Pending", rejectReason: "" },
    { id: 2, student: "Ravi", reason: "Family function", status: "Pending", rejectReason: "" },
    { id: 3, student: "Nisha", reason: "Personal", status: "Pending", rejectReason: "" },
  ]);

  const handleAction = (id, action) => {
    const updated = requests.map((req) => {
      if (req.id === id) {
        if (action === "Rejected" && !req.rejectReason.trim()) {
          alert("Please provide a reason for rejection!");
          return req;
        }
        return { ...req, status: action };
      }
      return req;
    });
    setRequests(updated);
  };

  const handleReasonChange = (id, value) => {
    const updated = requests.map((req) =>
      req.id === id ? { ...req, rejectReason: value } : req
    );
    setRequests(updated);
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      
      <div className="flex-1  p-6 space-y-6">
        <Typography variant="h5" className="font-bold text-gray-800 mb-4">
          Leave / Outing Requests
        </Typography>

        {requests.map((req) => (
          <Card key={req.id} className="shadow-md mb-4">
            <CardContent>
              <div className="flex justify-between items-center">
                <div>
                  <Typography variant="h6">{req.student}</Typography>
                  <Typography className="text-sm text-gray-500">
                    Reason: {req.reason}
                  </Typography>
                </div>
                <Typography
                  className={`font-semibold ${
                    req.status === "Approved"
                      ? "text-green-600"
                      : req.status === "Rejected"
                      ? "text-red-500"
                      : "text-yellow-600"
                  }`}
                >
                  {req.status}
                </Typography>
              </div>

              {req.status === "Pending" && (
                <div className="mt-3 space-x-3">
                  <TextField
                    label="Reason (if rejecting)"
                    size="small"
                    variant="outlined"
                    value={req.rejectReason}
                    onChange={(e) => handleReasonChange(req.id, e.target.value)}
                  />
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleAction(req.id, "Approved")}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleAction(req.id, "Rejected")}
                  >
                    Reject
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LeaveRequests;
