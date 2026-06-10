import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserPlus,
  FaArrowLeft,
} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setError("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.name || !formData.email || !formData.password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // fake registered users storage
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const userExists = users.find(
        (u) => u.email === formData.email
      );

      if (userExists) {
        setLoading(false);
        setError("User already exists with this email");
        return;
      }

     const newUser = {
  name: formData.name,
  email: formData.email.trim().toLowerCase(),
  password: formData.password,
};

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      setLoading(false);
      setSuccess("Registration successful!");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-black to-slate-900 px-4 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-yellow-500/20 blur-[180px] -top-20 -left-20 animate-pulse" />
      <div className="absolute w-[450px] h-[450px] rounded-full bg-sky-500/20 blur-[180px] bottom-0 right-0 animate-pulse" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-[32px] border border-white/10 bg-white/[0.05] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,.6)]">

        {/* Header */}
        <div className="text-center">
          <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center bg-gradient-to-br from-yellow-400 to-amber-500">
            <FaUserPlus size={40} className="text-black" />
          </div>

          <h1 className="text-4xl font-bold text-white mt-5">
            Create Account
          </h1>

          <p className="text-slate-400 mt-2">
            Join the CRM Platform
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            {error}
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="mt-5 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
            {success}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-4 rounded-2xl bg-black text-white border border-white/10"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 rounded-2xl bg-black text-white border border-white/10"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-4 pr-12 rounded-2xl bg-black text-white border border-white/10"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 text-black"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        {/* Back */}
        <button
          onClick={() => navigate("/")}
          className="w-full mt-4 py-3 rounded-2xl border border-white/10 text-white"
        >
          <FaArrowLeft className="inline mr-2" />
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default Register;