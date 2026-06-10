const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    email: {
  type: String,
  required: true,
  unique: true,
  lowercase: true,   // 👈 ADD THIS
  trim: true,        // 👈 ALSO ADD THIS
},
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    default: "User",
  },

  resetPasswordToken: String,

  resetPasswordExpire: Date,
});

module.exports = mongoose.model(
  "User",
  userSchema
);