const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({

userId: {
type: mongoose.Schema.Types.ObjectId,
ref: "User"
},

roomId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Room"
},

checkIn: {
type: Date,
required: true
},

checkOut: {
type: Date,
required: true
},

totalPrice: {
type: Number,
required: true
}

}, { timestamps: true });

module.exports = mongoose.model("Booking", BookingSchema);