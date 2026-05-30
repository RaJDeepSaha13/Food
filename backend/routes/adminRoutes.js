const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Donation = require("../models/Donation");

// GET ALL DONORS
router.get("/donors", async (req, res) => {
  try {
    const donors = await User.find({ role: "Donor" });
    res.json(donors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL NGOS
router.get("/ngos", async (req, res) => {
  try {
    const ngos = await User.find({ role: "NGO" });
    res.json(ngos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL DONATIONS
router.get("/donations", async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE USER
router.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
