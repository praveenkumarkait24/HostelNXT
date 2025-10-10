// src/components/AddRequestForm.jsx
import React, { useState } from "react";

const AddRequestForm = ({ requestType, onAdd }) => {
  const [reason, setReason] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reason || !date) {
      alert("Please fill all fields");
      return;
    }
    onAdd({ type: requestType, reason, date, status: "Pending" });
    setReason("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-4">
      <h2 className="text-lg font-bold mb-2">New {requestType} Request</h2>

      <div className="mb-2">
        <label className="block font-medium">Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 w-full"
          required
        />
      </div>

      <div className="mb-2">
        <label className="block font-medium">Reason:</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="border p-2 w-full"
          required
        />
      </div>

      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
        Add Request
      </button>
    </form>
  );
};

export default AddRequestForm;
