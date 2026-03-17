// @ts-nocheck
const express = require("express");
const jwt = require("jsonwebtoken");
const Meeting = require("../models/Meeting");
const verifyToken = require("../middleware/auth");
const router = express.Router();

const resolveSiteCode = (req) => {
  let siteCode = req.query?.siteCode;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    try {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "your-secret-key",
      );
      if (decoded?.siteCode) {
        siteCode = decoded.siteCode;
      }
    } catch (error) {
      // Ignore invalid token for public route and fallback to query/default siteCode
    }
  }

  return siteCode || "gram-p";
};

// Get all meetings (public) - supports siteCode query parameter
router.get("/", async (req, res) => {
  try {
    const siteCode = resolveSiteCode(req);
    const filter = { siteCode };
    const meetings = await Meeting.find(filter).sort({ date: -1 });
    res.json(meetings);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Create meeting (protected)
router.post("/", verifyToken, async (req, res) => {
  try {
    const meeting = new Meeting({
      ...req.body,
      siteCode: req.siteCode,
    });
    await meeting.save();
    res.status(201).json(meeting);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

// Update meeting (protected)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const meeting = await Meeting.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      req.body,
      {
        new: true,
      },
    );
    if (!meeting) return res.status(404).json({ message: "Meeting not found" });
    res.json(meeting);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

// Delete meeting (protected)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const meeting = await Meeting.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!meeting) return res.status(404).json({ message: "Meeting not found" });
    res.json({ message: "Meeting deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
