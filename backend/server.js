const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// 🔥 MIDDLEWARE
app.use(cors());
app.use(express.json());

// 🔥 MONGODB CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/foodapp")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.error("MongoDB Error:", err));

// 🔥 ROUTES
const donationRoutes = require("./routes/donationRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");

app.use("/api/donations", donationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// 🔥 TEST ROUTE (optional)
app.get("/", (req, res) => {
res.send("API is running 🚀");
});

// 🔥 SERVER START
app.listen(5000, () => {
console.log("Server running on port 5000");
});
