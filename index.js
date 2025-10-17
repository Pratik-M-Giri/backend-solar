const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: [

    "http://localhost:5173",
    "http://localhost:5000",
    "https://backend-solar-drab.vercel.app",
    "https://newra-grids-solar-kappa.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// 🔹 DB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((error) => {
    console.error("❌ Error connecting to MongoDB:", error.message);
    process.exit(1);
  });

// 🔹 Routes
app.use("/contact", require("./routes/contactRoutes"));
app.use("/admin", require("./routes/adminRoutes"));

// 🔹 404 handler
app.use(/.*/, (req, res) => {
  res.status(404).json({ message: "Resource Not Found" });
});

// 🔹 Error handler
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.status || 500).json({ message: err.message || "Internal Server Error" });
});

// 🔹 Start server
const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
module.exports = app;
