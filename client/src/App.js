import React, { useState } from "react";
import RoomList from "./components/RoomList";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import Login from "./components/Login";
import Register from "./components/Register";
import LandingPage from "./components/LandingPage";

function App() {
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">

      {/* 🔐 NOT LOGGED IN */}
      {!user ? (
        showLogin ? (
          <Login
            setUser={setUser}
            setShowLogin={setShowLogin}
            setShowRegister={setShowRegister}
          />
        ) : showRegister ? (
          <Register
            setShowLogin={setShowLogin}
            setShowRegister={setShowRegister}
          />
        ) : (
          <LandingPage
            setShowLogin={setShowLogin}
            setShowRegister={setShowRegister}
          />
        )
      ) : (
        <>
          {/* 👋 TOP RIGHT USER + LOGOUT */}
          <div className="flex justify-end items-center p-6">
            <span className="mr-4 font-medium text-gray-700">
              👋 {user.name}
            </span>
            <button
              onClick={() => {
                localStorage.removeItem("user");
                setUser(null);
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>

          {/* 🎉 GREETING */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg mx-6 mb-6">
            <h2 className="text-2xl font-bold">
              Welcome back, {user.name} 👋
            </h2>
            <p className="text-sm opacity-90">
              Ready to book your next stay?
            </p>
          </div>

          {/* 🏨 ROOMS */}
          <div className="px-6">
            <RoomList setSelectedRoom={setSelectedRoom} />
          </div>

          {/* 📝 BOOKING FORM */}
          <div className="bg-white p-6 rounded-2xl shadow-lg m-6">
            <BookingForm selectedRoom={selectedRoom} user={user} />
          </div>

          {/* 📋 BOOKING LIST */}
          <div className="bg-white p-6 rounded-2xl shadow-lg m-6">
            <BookingList user={user} />
          </div>
        </>
      )}
    </div>
  );
}

export default App;