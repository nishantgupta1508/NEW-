import React, { useState } from "react";
import axios from "axios";

function Register({ setShowLogin,setShowRegister }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:50000/api/auth/register", form);
      alert("✅ Registered successfully");

      // switch to login
      setShowLogin(true);
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          📝 Create Account
        </h2>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          className="w-full p-3 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          onChange={handleChange}
        />

        {/* Button */}
        <button
          onClick={handleRegister}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Register
        </button>

        {/* Switch to login */}
        <p className="text-center text-gray-500 mt-4 text-sm">
          Already have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer font-medium"
           onClick={() => {
  setShowRegister(false);
  setShowLogin(true);
}}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Register;