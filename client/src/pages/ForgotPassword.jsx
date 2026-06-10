import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import {
  FaEnvelope,
  FaArrowLeft,
  FaPaperPlane,
} from "react-icons/fa";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email) {
      setError(
        "Please enter your email address."
      );
      return;
    }

    try {
      setLoading(true);

      const res = await API.post(
        "/auth/forgot-password",
        {
          email,
        }
      );

      setMessage(
        res.data.message ||
          "Password reset link sent successfully."
      );

      setEmail("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send reset link."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gradient-to-br
      from-slate-950
      via-slate-900
      to-black
      px-4
      relative
      overflow-hidden
    "
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        w-[450px]
        h-[450px]
        rounded-full
        bg-yellow-500/20
        blur-[180px]
        -top-20
        -left-20
        animate-pulse
      "
      />

      <div
        className="
        absolute
        w-[450px]
        h-[450px]
        rounded-full
        bg-sky-500/20
        blur-[180px]
        bottom-0
        right-0
        animate-pulse
      "
      />

      {/* Card */}

      <div
        className="
        w-full
        max-w-md
        p-8
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.05]
        backdrop-blur-2xl
        shadow-[0_30px_80px_rgba(0,0,0,.6)]
        relative
        z-10
      "
      >
        {/* Icon */}

        <div className="text-center">
          <div
            className="
            w-24
            h-24
            mx-auto
            rounded-full
            flex
            items-center
            justify-center
            bg-gradient-to-br
            from-yellow-400
            to-amber-500
            shadow-[0_0_40px_rgba(251,191,36,.5)]
          "
          >
            <FaEnvelope
              size={38}
              className="text-black"
            />
          </div>

          <h1
            className="
            text-3xl
            font-bold
            text-white
            mt-5
          "
          >
            Forgot Password
          </h1>

          <p className="text-slate-400 mt-2">
            Enter your registered email
            address to receive a reset
            link.
          </p>
        </div>

        {/* Success */}

        {message && (
          <div
            className="
            mt-5
            p-4
            rounded-xl
            bg-green-500/10
            border
            border-green-500/20
            text-green-400
          "
          >
            {message}
          </div>
        )}

        {/* Error */}

        {error && (
          <div
            className="
            mt-5
            p-4
            rounded-xl
            bg-red-500/10
            border
            border-red-500/20
            text-red-400
          "
          >
            {error}
          </div>
        )}

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="mt-6"
        >
          <div className="relative">
            <FaEnvelope
              className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-slate-400
              text-lg
            "
            />

            <input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              required
              className="
              w-full
              pl-12
              pr-4
              py-4
              rounded-2xl
              bg-black
              border
              border-white/10
              text-white
              placeholder-slate-500
              focus:outline-none
              focus:border-yellow-400
              focus:ring-2
              focus:ring-yellow-400/30
            "
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            mt-5
            py-4
            rounded-2xl
            font-bold
            text-black
            bg-gradient-to-r
            from-yellow-400
            to-amber-500
            hover:scale-105
            transition-all
            duration-300
            flex
            items-center
            justify-center
            gap-2
          "
          >
            {loading ? (
              "Sending..."
            ) : (
              <>
                <FaPaperPlane />
                Send Reset Link
              </>
            )}
          </button>
        </form>

        {/* Back Button */}

        <button
          onClick={() =>
            navigate("/")
          }
          className="
          w-full
          mt-4
          py-3
          rounded-2xl
          border
          border-white/10
          text-slate-300
          hover:bg-white/5
          transition-all
          flex
          items-center
          justify-center
          gap-2
        "
        >
          <FaArrowLeft />
          Back to Login
        </button>

        {/* Footer */}

        <div className="mt-6 text-center">
          <span
            className="
            px-4
            py-2
            rounded-full
            bg-green-500/10
            text-green-400
            text-xs
            border
            border-green-500/20
          "
          >
            🔒 Secure Password Recovery
          </span>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;