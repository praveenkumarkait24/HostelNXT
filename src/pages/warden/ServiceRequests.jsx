import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Divider,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";

const ServiceRequests = () => {
  const [requests, setRequests] = useState([
    { id: 1, title: "Fan not working", student: "John", status: "Pending", reason: "", technician: "" },
    { id: 2, title: "Wi-Fi issue", student: "Arun", status: "Pending", reason: "", technician: "" },
    { id: 3, title: "Tap leakage", student: "Kiran", status: "Pending", reason: "", technician: "" },
  ]);

  const [technicians] = useState(["Alex", "Ravi", "Priya", "John"]);

  const handleAction = (id, action) => {
    const updated = requests.map((req) => {
      if (req.id === id) {
        if (action === "Reject" && !req.reason.trim()) {
          alert("Please provide a reason for rejection!");
          return req;
        }
        if (action === "Approved" && !req.technician) {
          alert("Please assign a technician!");
          return req;
        }
        return { ...req, status: action };
      }
      return req;
    });
    setRequests(updated);
  };

  const handleReasonChange = (id, value) => {
    const updated = requests.map((req) => (req.id === id ? { ...req, reason: value } : req));
    setRequests(updated);
  };

  const handleTechnicianChange = (id, value) => {
    const updated = requests.map((req) => (req.id === id ? { ...req, technician: value } : req));
    setRequests(updated);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <div className="flex-1 p-6 space-y-6">

        {/* Available Technicians */}
        <Card className="shadow-lg rounded-lg p-6 bg-gradient-to-r from-blue-100 to-blue-50">
          <Typography variant="h6" className="font-bold text-blue-800 mb-4">
            Available Technicians
          </Typography>
          <div className="flex flex-wrap gap-4">
            {technicians.map((tech, idx) => (
              <span
                key={idx}
                className="bg-blue-200 text-blue-800 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-blue-300 transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </Card>

        {/* Service Requests */}
        <Typography variant="h5" className="font-bold text-gray-800 mb-4">
          Service Requests
        </Typography>

        {requests.map((req) => (
          <Card key={req.id} className="shadow-lg rounded-lg bg-white">
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <Typography variant="h6" className="text-blue-700 font-semibold">
                    {req.title}
                  </Typography>
                  <Typography className="text-sm text-gray-500">
                    Student: {req.student}
                  </Typography>
                  {req.technician && (
                    <Typography className="text-sm text-green-700 font-medium">
                      Assigned Technician: {req.technician}
                    </Typography>
                  )}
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
                <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <TextField
                    label="Reason (if rejecting)"
                    size="small"
                    variant="outlined"
                    value={req.reason}
                    onChange={(e) => handleReasonChange(req.id, e.target.value)}
                    className="w-full"
                  />

                  {/* Technician Dropdown */}
                  <FormControl size="small" variant="outlined" className="w-full">
                    <InputLabel>Assign Technician</InputLabel>
                    <Select
                      value={req.technician}
                      onChange={(e) => handleTechnicianChange(req.id, e.target.value)}
                      label="Assign Technician"
                    >
                      {technicians.map((tech) => (
                        <MenuItem key={tech} value={tech}>
                          {tech}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      variant="contained"
                      color="success"
                      className="flex-1"
                      onClick={() => handleAction(req.id, "Approved")}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      className="flex-1"
                      onClick={() => handleAction(req.id, "Rejected")}
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ServiceRequests;
