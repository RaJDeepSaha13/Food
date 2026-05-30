const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");

// GET all donations (for both dashboards to sync)
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.json({ donations });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create donation
router.post("/", async (req, res) => {
  try {
    const donation = new Donation(req.body);
    await donation.save();
    res.json({ success: true, donation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update status (what NGO buttons call)
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ success: true, donation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE donation
router.delete("/:id", async (req, res) => {
  try {
    await Donation.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
