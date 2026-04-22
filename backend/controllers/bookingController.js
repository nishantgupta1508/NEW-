const Booking = require("../models/Booking");
const User=require("../models/User");

// Create Booking
exports.createBooking = async (req, res) => {
  try {

    const { roomId, checkIn, checkOut } = req.body;

    // 🔍 Check if room already booked
    const existingBooking = await Booking.findOne({
      roomId: roomId,
      $or: [
        {
          checkIn: { $lte: checkOut },
          checkOut: { $gte: checkIn }
        }
      ]
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Room already booked for selected dates"
      });
    }

    // ✅ Create booking if available
    const booking = new Booking(req.body);
    const savedBooking = await booking.save();

    res.status(201).json(savedBooking);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getBookingsByUser = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId })
     .populate({
    path: "userId",
    model: "User"
  })
  .populate({
    path: "roomId",
    model: "Room"
  });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    const deletedBooking = await Booking.findByIdAndDelete(req.params.id);

    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Booking cancelled successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};