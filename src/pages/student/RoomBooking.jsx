import React, { useState, useEffect } from "react";

const RoomBooking = () => {
  const [teamName, setTeamName] = useState("");
  const [teamMembers, setTeamMembers] = useState([]);
  const [bookingRequests, setBookingRequests] = useState([]);
  const [newRoom, setNewRoom] = useState("");
  const [creatingTeam, setCreatingTeam] = useState(false);
  const [memberInputs, setMemberInputs] = useState(["", "", "", ""]);

  // Create team
  const submitTeam = () => {
    if (!teamName.trim()) {
      alert("Enter a team name");
      return;
    }
    const membersFilled = memberInputs.every((m) => m.trim() !== "");
    if (!membersFilled) {
      alert("Enter all four member names");
      return;
    }
    setTeamMembers(memberInputs);
    setCreatingTeam(false);
    alert(`Team "${teamName}" created with members: ${memberInputs.join(", ")}`);
  };

  // Join team
  const joinTeam = () => {
    const memberName = prompt("Enter your name to join the team");
    if (memberName) {
      if (teamMembers.includes(memberName)) {
        alert("Member already in the team!");
        return;
      }
      if (teamMembers.length >= 4) {
        alert("Team already full!");
        return;
      }
      setTeamMembers([...teamMembers, memberName]);
      alert(`${memberName} joined the team`);
    }
  };

  // Book a room
  const bookRoom = () => {
    if (!newRoom) {
      alert("Enter room name");
      return;
    }
    const request = {
      id: Date.now(),
      room: newRoom,
      status: "Pending",
      timer: 600, // 10 minutes in seconds
    };
    setBookingRequests([...bookingRequests, request]);
    setNewRoom("");
  };

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setBookingRequests((prev) =>
        prev.map((req) =>
          req.status === "Pending" && req.timer > 0
            ? { ...req, timer: req.timer - 1 }
            : req.status === "Pending" && req.timer === 0
            ? { ...req, status: "Rejected" }
            : req
        )
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Accept or reject booking
  const handleBookingAction = (id, action) => {
    setBookingRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: action } : req))
    );
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Room Booking</h1>

      {/* Team Section */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Team Options</h2>

        {!creatingTeam ? (
          <div className="flex gap-4 mb-4">
            <button
              onClick={() => setCreatingTeam(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Create Team
            </button>
            <button
              onClick={joinTeam}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Join Team
            </button>
          </div>
        ) : (
          <div className="space-y-3 mb-4">
            <input
              type="text"
              placeholder="Team Name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              className="border p-2 rounded w-full"
            />
            {memberInputs.map((member, index) => (
              <input
                key={index}
                type="text"
                placeholder={`Member ${index + 1} Name`}
                value={member}
                onChange={(e) => {
                  const newInputs = [...memberInputs];
                  newInputs[index] = e.target.value;
                  setMemberInputs(newInputs);
                }}
                className="border p-2 rounded w-full"
              />
            ))}
            <div className="flex gap-2">
              <button
                onClick={submitTeam}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Submit Team
              </button>
              <button
                onClick={() => setCreatingTeam(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div>
          <strong>Team Members ({teamMembers.length}/4):</strong>{" "}
          {teamMembers.length > 0 ? teamMembers.join(", ") : "None"}
        </div>
      </div>

      {/* Room Booking Section */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Book a Room</h2>
        {teamMembers.length === 4 ? (
          <div className="flex gap-4 mb-4">
            <input
              type="text"
              placeholder="Room Name"
              value={newRoom}
              onChange={(e) => setNewRoom(e.target.value)}
              className="border p-2 rounded"
            />
            <button
              onClick={bookRoom}
              className="bg-purple-600 text-white px-4 py-2 rounded"
            >
              Book Room
            </button>
          </div>
        ) : (
          <p className="text-red-600">
            You need exactly 4 team members to book a room.
          </p>
        )}

        {/* Booking Requests */}
        <h3 className="text-lg font-semibold mb-2">Booking Requests</h3>
        {bookingRequests.length === 0 && <p>No bookings yet</p>}
        {bookingRequests.map((req) => (
          <div
            key={req.id}
            className="border p-4 rounded mb-3 bg-gray-50 shadow-sm"
          >
            <div className="flex justify-between">
              <div>
                <strong>Room:</strong> {req.room}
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
              <div className="mt-2 flex items-center gap-3">
                <div>
                  <strong>Time left:</strong>{" "}
                  {Math.floor(req.timer / 60)}:
                  {("0" + (req.timer % 60)).slice(-2)} mins
                </div>
                <button
                  onClick={() => handleBookingAction(req.id, "Approved")}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleBookingAction(req.id, "Rejected")}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Deny
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomBooking;
