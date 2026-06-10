import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUserShield,
  FaSpinner,
} from "react-icons/fa";

import { HiOutlineMail } from "react-icons/hi";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [capsLock, setCapsLock] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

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

  if (!formData.email || !formData.password) {
    setError("Please enter email and password");
    return;
  }

  setLoading(true);

  setTimeout(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) =>
        u.email === formData.email.trim().toLowerCase() &&
        u.password === formData.password
    );

    if (!foundUser) {
      setLoading(false);
      setLoginAttempts((prev) => prev + 1);
      setError("Invalid credentials or user not registered");
      return;
    }

    // success login
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: foundUser.name,
        email: foundUser.email,
      })
    );

    localStorage.setItem("token", "fake-token-123");

    setLoading(false);
    navigate("/leads");
  }, 800);
};

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10 relative overflow-hidden">
      
      {/* Background */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-yellow-500/20 blur-[180px] -top-20 -left-20 animate-pulse" />
      <div className="absolute w-[450px] h-[450px] rounded-full bg-sky-500/20 blur-[180px] bottom-0 right-0 animate-pulse" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md p-8 rounded-[32px] border border-white/10 bg-white/[0.05] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,.6)]">

        {/* Header */}
        <div className="text-center">
          <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center bg-gradient-to-br from-yellow-400 to-amber-500 shadow-[0_0_40px_rgba(251,191,36,.5)]">
            <FaUserShield size={42} className="text-slate-900" />
          </div>

          <h1 className="text-4xl font-extrabold text-white mt-5">
            CRM Login
          </h1>

          <p className="text-slate-400 mt-2">
            Welcome back to your CRM
          </p>

          <span className="block mt-3 text-yellow-400 text-sm">
            {time.toLocaleTimeString()}
          </span>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/20 p-3 text-red-300">
            {error}
          </div>
        )}

        {/* Attempts */}
        {loginAttempts > 0 && (
          <div className="mt-3 text-sm text-orange-400">
            Failed Attempts: {loginAttempts}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">

          {/* Email */}
          <div>
            <label className="text-sm text-slate-300">
              Email Address
            </label>

            <div className="relative mt-2">
              <HiOutlineMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email"
                className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-white outline-none focus:border-yellow-400"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-slate-300">
              Password
            </label>

            <div className="relative mt-2">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                onKeyUp={(e) =>
                  setCapsLock(e.getModifierState("CapsLock"))
                }
                placeholder="Enter Password"
                className="w-full rounded-2xl bg-white/5 border border-white/10 py-4 pl-12 pr-12 text-white outline-none focus:border-yellow-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {capsLock && (
              <p className="mt-2 text-sm text-red-400">
                Caps Lock is ON
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-bold transition-all duration-300 ${
              loading
                ? "bg-gray-600 cursor-not-allowed text-white"
                : "bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-900 hover:scale-[1.02]"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <FaSpinner className="animate-spin" />
                Signing In...
              </span>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-slate-400">
          Don't have an account?
          <button
            onClick={() => navigate("/register")}
            className="ml-2 font-medium text-yellow-400 hover:text-yellow-300"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;