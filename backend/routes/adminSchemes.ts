// @ts-nocheck
const express = require("express");
const AdminScheme = require("../models/AdminScheme");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// GET all schemes
router.get("/", verifyToken, async (req, res) => {
  try {
    console.log("Fetching schemes for siteCode:", req.siteCode);
    const schemes = await AdminScheme.find({ siteCode: req.siteCode });
    console.log("Found schemes:", schemes.length);
    res.json(schemes);
  } catch (error) {
    console.error("Error fetching schemes:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// POST create scheme
router.post("/", verifyToken, async (req, res) => {
  const { title, description, date, status } = req.body;
  console.log("Creating scheme:", {
    title,
    description,
    date,
    status,
    siteCode: req.siteCode,
  });
  try {
    const scheme = new AdminScheme({
      title,
      description,
      date: new Date(date),
      status,
      siteCode: req.siteCode,
    });
    await scheme.save();
    console.log("Scheme saved successfully:", scheme);
    res.status(201).json(scheme);
  } catch (error) {
    console.error("Error creating scheme:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// PUT update scheme
router.put("/:id", verifyToken, async (req, res) => {
  const { title, description, date, status } = req.body;
  try {
    const scheme = await AdminScheme.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      { title, description, date, status },
      { new: true },
    );
    if (!scheme) return res.status(404).json({ message: "Scheme not found" });
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE scheme
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const scheme = await AdminScheme.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!scheme) return res.status(404).json({ message: "Scheme not found" });
    res.json({ message: "Scheme deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
