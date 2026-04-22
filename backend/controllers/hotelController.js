const Hotel = require("../models/Hotel");

// Add Hotel
exports.createHotel = async (req, res) => {
  try {

    const hotel = new Hotel(req.body);

    const savedHotel = await hotel.save();

    res.status(201).json(savedHotel);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getHotels = async (req, res) => {
  try {

    const city = req.query.city;

    let hotels;

    if (city) {
      hotels = await Hotel.find({ city });
    } else {
      hotels = await Hotel.find();
    }

    res.status(200).json(hotels);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};