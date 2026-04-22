import React from "react";

function LandingPage({ setShowLogin }) {
  return (
    <div className="w-full min-h-screen bg-gray-100">

      {/* 🔵 NAVBAR */}
      <div className="flex justify-between items-center px-10 py-4 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-blue-600">🏨 AASHRAY</h1>

        <div className="space-x-8 hidden md:flex font-medium">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#hotels" className="hover:text-blue-600">Hotels</a>
          <a href="#offers" className="hover:text-blue-600">Offers</a>
          <a href="#about" className="hover:text-blue-600">About</a>
        </div>

        <button
          onClick={() => setShowLogin(true)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Login
        </button>
      </div>

      {/* 🔥 HERO */}
      <div
        id="home"
        className="relative h-[550px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative text-center text-white">
          <h1 className="text-5xl font-bold mb-4">
            Book Hotels, Stay Smart 🏨
          </h1>
          <p className="text-lg mb-6">
            Best prices • Luxury stays • Instant booking
          </p>
        </div>

        {/* 🔍 ADVANCED SEARCH */}
        <div className="absolute bottom-[-60px] w-full flex justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-6xl grid md:grid-cols-5 gap-4">

            <input
              type="text"
              placeholder="Where are you going?"
              className="border p-3 rounded-lg"
            />

            <input type="date" className="border p-3 rounded-lg" />
            <input type="date" className="border p-3 rounded-lg" />

            <select className="border p-3 rounded-lg">
              <option>Guests</option>
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
            </select>

            <button className="bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* 🎁 OFFERS */}
      <div id="offers" className="mt-24 px-10">
        <h2 className="text-2xl font-bold mb-6">🔥 Exclusive Offers</h2>

        <div className="flex gap-6 overflow-x-auto pb-4">

          {["₹1000 OFF", "20% Cashback", "Free Breakfast", "Luxury Deals"].map(
            (offer, i) => (
              <div
                key={i}
                className="min-w-[250px] bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-xl shadow-md"
              >
                <h3 className="text-xl font-bold">{offer}</h3>
                <p className="text-sm mt-2">Limited time offer</p>
              </div>
            )
          )}

        </div>
      </div>

      {/* 🌍 DESTINATIONS */}
      <div className="mt-16 px-10">
        <h2 className="text-2xl font-bold mb-6">Trending Destinations</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { city: "Goa", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
            { city: "Manali", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
            { city: "Jaipur", img: "https://images.unsplash.com/photo-1477587458883-47145ed94245" },
            { city: "Kerala", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
          ].map((item, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden shadow-md">
              <img src={item.img} className="h-40 w-full object-cover" />
              <div className="absolute bottom-0 bg-black/50 text-white w-full p-2">
                {item.city}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🏨 HOTEL LIST */}
      <div id="hotels" className="mt-16 px-10">
        <h2 className="text-3xl font-bold text-center mb-10">
          Popular Hotels
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              name: "Taj Palace",
              location: "Delhi",
              price: "₹6000",
              rating: "4.8",
              img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
            },
            {
              name: "Beach Resort",
              location: "Goa",
              price: "₹4500",
              rating: "4.5",
              img: "https://images.unsplash.com/photo-1501117716987-c8e1ecb210f1",
            },
            {
              name: "Royal Palace",
              location: "Udaipur",
              price: "₹7000",
              rating: "4.9",
              img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
            },
            {
              name: "Hill Retreat",
              location: "Manali",
              price: "₹3500",
              rating: "4.3",
              img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
            },
          ].map((hotel, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

              <img src={hotel.img} className="h-48 w-full object-cover" />

              <div className="p-4">
                <h3 className="font-semibold text-lg">{hotel.name}</h3>
                <p className="text-gray-500 text-sm">{hotel.location}</p>

                <div className="flex justify-between items-center mt-2">
                  <span className="text-green-600 font-bold">{hotel.price}</span>
                  <span className="bg-green-500 text-white px-2 py-1 rounded text-sm">
                    ⭐ {hotel.rating}
                  </span>
                </div>

                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📄 ABOUT */}
      <div id="about" className="mt-20 px-10 text-center">
        <h2 className="text-3xl font-bold mb-4">About AASHRAY</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We provide a seamless hotel booking experience with best deals,
          trusted stays, and instant booking.
        </p>
      </div>

      {/* 🔻 FOOTER */}
      <div className="mt-20 bg-gray-900 text-white px-10 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h2 className="font-bold text-xl mb-2">AASHRAY</h2>
            <p className="text-gray-400">
              Your trusted travel partner.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Quick Links</h3>
            <p>Hotels</p>
            <p>Offers</p>
            <p>About</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Contact</h3>
            <p>Email: support@aashray.com</p>
            <p>Phone: +91 9876543210</p>
          </div>
        </div>

        <p className="text-center text-gray-500 mt-6">
          © 2026 AASHRAY. All rights reserved.
        </p>
      </div>

    </div>
  );
}

export default LandingPage;