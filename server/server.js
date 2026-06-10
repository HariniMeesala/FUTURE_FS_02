require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// DB
connectDB();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("CRM Backend Running Successfully");
});

// ✅ IMPORT ROUTES (THIS WAS MISSING)
const authRoutes = require("./routes/authRoutes");
const leadRoutes = require("./routes/leadRoutes");

// ✅ USE ROUTES (THIS WAS MISSING)
app.use("/api/auth", authRoutes);
app.use("/api/leads", leadRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
app.listen(PORT, () => {
  console.log("SERVER IS RUNNING ON PORT:", PORT);
});