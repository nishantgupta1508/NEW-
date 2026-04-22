const Room = require("../models/Room");

// Create Room
exports.createRoom = async (req, res) => {
  try {

    const room = new Room(req.body);

    const savedRoom = await room.save();

    res.status(201).json(savedRoom);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Rooms by Hotel
exports.getRoomsByHotel = async (req, res) => {
  try {

    const rooms = await Room.find({ hotelId: req.params.hotelId });

    res.status(200).json(rooms);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Get ALL rooms (NEW FUNCTION)
exports.getRooms = async (req, res) => {
  try {
    const rooms = await Room.find(); // no filter
    res.status(200).json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};