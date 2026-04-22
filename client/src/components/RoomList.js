import React, { useEffect, useState } from "react";
import axios from "axios";

function RoomList({ setSelectedRoom }) {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const res = await axios.get("http://localhost:50000/api/rooms");
      setRooms(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Available Rooms</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {rooms.map((room) => (
        <div
  key={room._id}
  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-1 transition duration-300"
>
  <img
    src={`https://picsum.photos/400/250?random=${room._id}`}
    alt="room"
    className="w-full h-48 object-cover"
  />

  <div className="p-4">
    <h3 className="text-lg font-semibold text-gray-800">
      {room.title}
    </h3>

    <p className="text-gray-500 text-sm mt-1">
      👥 {room.maxPeople} people
    </p>

    <p className="text-green-600 font-bold text-lg mt-2">
      ₹ {room.price}
    </p>

    <button
      onClick={() => setSelectedRoom(room)}
      className="mt-4 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-2 rounded-lg font-medium hover:opacity-90 transition"
    >
      Book Now
    </button>
  </div>
</div>
        ))}
      </div>
    </div>
  );
}

export default RoomList;