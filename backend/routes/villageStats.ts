// @ts-nocheck
const express = require("express");
const VillageStats = require("../models/VillageStats");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// Get village stats (protected)
router.get("/", verifyToken, async (req, res) => {
  try {
    let stats = await VillageStats.findOne({ siteCode: req.siteCode });
    if (!stats) {
      // Create default data if none exists
      stats = new VillageStats({
        siteCode: req.siteCode,
        population: 5000,
        households: 1200,
        area: 10,
        literacy: 85,
      });
      await stats.save();
    }
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update village stats (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    const stats = await VillageStats.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
    });
    res.json(stats);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

module.exports = router;
