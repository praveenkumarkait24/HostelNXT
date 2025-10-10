import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, Typography, Divider } from "@mui/material";
import WardenNavbar from "../warden/WardenNavbar";

const WardenDashboard = () => {
  const serviceData = [
  { name: "Services", Completed: 15, Incomplete: 5, Approved: 7, Pending: 6 },
  { name: "Leave", Completed: 8, Incomplete: 2, Approved: 10, Pending: 3 },
];


  const serviceRequests = [
    { id: 1, title: "Light not working", status: "Completed" },
    { id: 2, title: "Leaky faucet", status: "Incomplete" },
    { id: 3, title: "Broken chair", status: "Completed" },
  ];

  const leaveRequests = [
    { id: 1, student: "John Doe", reason: "Medical", status: "Approved" },
    { id: 2, student: "Jane Smith", reason: "Family Event", status: "Pending" },
    { id: 3, student: "Mark Lee", reason: "Urgent Work", status: "Approved" },
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-8">
        {/* Header */}
        <Typography variant="h4" className="font-bold text-gray-800 mb-4">
          Dashboard Overview
        </Typography>

        {/* Recent Requests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Service Requests */}
          <Card className="shadow-lg rounded-lg">
            <CardContent>
              <Typography variant="h6" className="mb-3 text-gray-700">
                Recent Service Requests
              </Typography>
              <Divider className="mb-3" />
              {serviceRequests.map((req) => (
                <div key={req.id} className="flex justify-between py-2 border-b last:border-none">
                  <Typography>{req.title}</Typography>
                  <Typography
                    className={`font-semibold ${
                      req.status === "Completed"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {req.status}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Leave Requests */}
          <Card className="shadow-lg rounded-lg">
            <CardContent>
              <Typography variant="h6" className="mb-3 text-gray-700">
                Recent Leave Requests
              </Typography>
              <Divider className="mb-3" />
              {leaveRequests.map((req) => (
                <div key={req.id} className="flex justify-between py-2 border-b last:border-none">
                  <div>
                    <Typography className="font-medium">{req.student}</Typography>
                    <Typography className="text-sm text-gray-500">
                      {req.reason}
                    </Typography>
                  </div>
                  <Typography
                    className={`font-semibold ${
                      req.status === "Approved"
                        ? "text-blue-600"
                        : "text-orange-500"
                    }`}
                  >
                    {req.status}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Chart Section */}
        <Card className="shadow-lg rounded-lg">
  <CardContent>
    <Typography variant="h6" className="mb-4 text-gray-700">
      Service & Leave Overview
    </Typography>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={serviceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <XAxis dataKey="name" stroke="#555" />
        <YAxis stroke="#555" />
        <Tooltip />
        <Legend verticalAlign="top" height={36} />

        {/* Service Bars */}
        <Bar dataKey="Completed" fill="#4CAF50" name="Service Completed" />
        <Bar dataKey="Incomplete" fill="#F44336" name="Service Incomplete" />

        {/* Leave Bars */}
        <Bar dataKey="Approved" fill="#2196F3" name="Leave Approved" />
        <Bar dataKey="Pending" fill="#FFC107" name="Leave Pending" />
      </BarChart>
    </ResponsiveContainer>
  </CardContent>
</Card>

      </div>
    </div>
  );
};

export default WardenDashboard;
