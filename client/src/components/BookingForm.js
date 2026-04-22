import React, { useState } from "react";
import axios from "axios";

function BookingForm({ selectedRoom }) {
  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
  });

  const userId = "69b584a43c5a3e3c2b91b2d1"; // 👉 replace with your userId

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedRoom) {
      return alert("⚠️ Please select a room first");
    }

    const bookingData = {
      userId:userId._id,
      roomId: selectedRoom._id,
      checkIn: form.checkIn,
      checkOut: form.checkOut,
      totalPrice: selectedRoom.price,
    };

    try {
      await axios.post("http://localhost:50000/api/bookings", bookingData);
      alert("✅ Booking Successful");
    } catch (err) {
      alert(err.response?.data?.message || "❌ Error");
    }
  };

  return (
  <div className="bg-white p-6 rounded-2xl shadow-lg border">

    {selectedRoom && (
      <div className="mb-4 p-4 bg-blue-50 rounded-xl">
        <p className="font-semibold text-gray-700">
          Selected: {selectedRoom.title}
        </p>
        <p className="text-green-600 font-bold">
          ₹ {selectedRoom.price}
        </p>
      </div>
    )}

    <form onSubmit={handleSubmit} className="space-y-4">

      <h2 className="text-xl font-semibold text-gray-700">
        📝 Book Your Room
      </h2>

      <input
        type="date"
        name="checkIn"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        onChange={handleChange}
      />

      <input
        type="date"
        name="checkOut"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        onChange={handleChange}
      />

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
      >
        Confirm Booking
      </button>

    </form>

  </div>
);
  
}

export default BookingForm;