const express = require("express");
const router = express.Router();

const { createBooking, getBookingsByUser ,deleteBooking} = require("../controllers/bookingController");

router.post("/", createBooking);

// NEW ROUTE
router.get("/user/:userId", getBookingsByUser);
router.delete("/:id", deleteBooking);
module.exports = router;
