import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HiUser, HiLockClosed } from "react-icons/hi"; // Icons for email & password

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "student@gmail.com" && password === "student123") {
      navigate("/student/dashboard");
    } else if (username === "warden@gmail.com" && password === "warden123") {
      navigate("/warden/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-400 to-indigo-500">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-96">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800">
          HostelNXT Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Username Field */}
          <div className="relative">
            <HiUser className="absolute top-3 left-3 text-gray-400" />
            <input
              type="email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Email Address"
              className="w-full border border-gray-300 px-10 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Password Field */}
          <div className="relative">
            <HiLockClosed className="absolute top-3 left-3 text-gray-400" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border border-gray-300 px-10 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow hover:scale-105 transition-transform duration-200"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-gray-500 text-sm">
          © 2025 HostelNXT. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;