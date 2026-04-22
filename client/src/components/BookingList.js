import React, { useEffect, useState } from "react";
import axios from "axios";

function BookingList() {
  const [bookings, setBookings] = useState([]);

  const userId = "69b584a43c5a3e3c2b91b2d1"; // 👉 same userId

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        `http://localhost:50000/api/bookings/user/${userId}`
      );
      setBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const cancelBooking = async (id) => {
    try {
      await axios.delete(`http://localhost:50000/api/bookings/${id}`);
      fetchBookings();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-700">
      📋 Your Bookings
    </h2>
      {bookings.length === 0 ? (
        <p className="text-gray-500">No bookings found</p>
      ) : (
        bookings.map((b) => (
         <div
  key={b._id}
  className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-xl transition flex justify-between items-center border"
>
  <div>
    <p className="font-semibold text-gray-800 text-lg">
      {b.roomId?.title}
    </p>

    <p className="text-sm text-gray-500 mt-1">
      📅 {new Date(b.checkIn).toDateString()} →{" "}
      {new Date(b.checkOut).toDateString()}
    </p>

    <p className="text-green-600 font-bold text-lg mt-2">
      ₹ {b.totalPrice}
    </p>
  </div>

  <button
    onClick={() => cancelBooking(b._id)}
    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
  >
    Cancel
  </button>
</div>
        ))
      )}
    </div>
  );
}

export default BookingList;