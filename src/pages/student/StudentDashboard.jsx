import React from "react";
import { HiUserCircle, HiMail, HiHome, HiPhone } from "react-icons/hi";

const StudentDashboard = () => {
  const personalInfo = {
    name: "John Doe",
    email: "student@gmail.com",
    room: "A-101",
    phone: "9876543210",
  };

  const recentRequests = [
    { type: "Leave", date: "2025-10-05", status: "Approved" },
    { type: "Service", date: "2025-10-07", status: "Completed" },
    { type: "Outing", date: "2025-10-10", status: "Pending" },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Student Dashboard</h1>

      {/* Personal Info */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center space-x-4">
            <HiUserCircle className="text-3xl text-blue-500" />
            <div>
              <p className="font-medium">Name</p>
              <p className="text-gray-600">{personalInfo.name}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <HiMail className="text-3xl text-green-500" />
            <div>
              <p className="font-medium">Email</p>
              <p className="text-gray-600">{personalInfo.email}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <HiHome className="text-3xl text-purple-500" />
            <div>
              <p className="font-medium">Room No</p>
              <p className="text-gray-600">{personalInfo.room}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <HiPhone className="text-3xl text-yellow-500" />
            <div>
              <p className="font-medium">Phone</p>
              <p className="text-gray-600">{personalInfo.phone}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Recent Requests</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-200">
            <thead className="bg-blue-50">
              <tr>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Request Type</th>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Date</th>
                <th className="px-6 py-3 border text-left text-gray-600 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests.map((req, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-3 border">{req.type}</td>
                  <td className="px-6 py-3 border">{req.date}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
