const express = require("express");
const { createRoom, getRooms,getRoomsByHotel } = require("../controllers/roomController");

const router = express.Router();

router.post("/", createRoom);
router.get("/:hotelId", getRoomsByHotel);
router.get("/",getRooms);

module.exports = router;