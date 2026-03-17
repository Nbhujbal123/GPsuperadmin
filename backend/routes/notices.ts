// @ts-nocheck
const express = require("express");
const jwt = require("jsonwebtoken");
const Notice = require("../models/Notice");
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

// Get all notices (public) - supports siteCode query parameter
router.get("/", async (req, res) => {
  try {
    const siteCode = resolveSiteCode(req);
    const filter = { siteCode };
    const notices = await Notice.find(filter).sort({ date: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Create notice (protected)
router.post("/", verifyToken, async (req, res) => {
  try {
    const notice = new Notice({
      ...req.body,
      siteCode: req.siteCode,
    });
    await notice.save();
    res.status(201).json(notice);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

// Update notice (protected)
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const notice = await Notice.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      req.body,
      { new: true },
    );
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json(notice);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

// Delete notice (protected)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const notice = await Notice.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json({ message: "Notice deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
