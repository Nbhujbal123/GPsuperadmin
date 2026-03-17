// @ts-nocheck
const express = require("express");
const AdminStructure = require("../models/AdminStructure");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// Get admin structure (protected)
router.get("/", verifyToken, async (req, res) => {
  try {
    let structure = await AdminStructure.findOne({
      siteCode: req.siteCode,
    });
    if (!structure) {
      // Create default data if none exists
      structure = new AdminStructure({
        siteCode: req.siteCode,
        structures: [
          "Water Supply and Sanitation",
          "Health and Education",
          "Finance and Planning",
          "Women and Child Development",
        ],
      });
      await structure.save();
    }
    res.json(structure);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Update admin structure (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    const structure = await AdminStructure.findOneAndUpdate(
      { siteCode: req.siteCode },
      req.body,
      {
        new: true,
        upsert: true,
      },
    );
    res.json(structure);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

module.exports = router;
