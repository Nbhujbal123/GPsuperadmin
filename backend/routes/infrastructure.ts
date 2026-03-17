// @ts-nocheck
const express = require("express");
const jwt = require("jsonwebtoken");
const Infrastructure = require("../models/Infrastructure");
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

// Get infrastructure (public) - supports siteCode query parameter
router.get("/", async (req, res) => {
  try {
    const siteCode = resolveSiteCode(req);
    const filter = { siteCode };
    let infra = await Infrastructure.findOne(filter);
    if (!infra) {
      // Create default data if none exists
      infra = new Infrastructure({
        siteCode,
        facilities: [
          "Primary School",
          "Anganwadi Center",
          "Primary Health Center",
          "Water Supply System",
          "Road Network",
          "Community Hall",
          "Sanitation Facilities",
        ],
      });
      await infra.save();
    }
    res.json(infra);
  } catch (error) {
    console.error("Infrastructure route error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Update infrastructure (protected)
router.put("/", verifyToken, async (req, res) => {
  try {
    const infra = await Infrastructure.findOneAndUpdate(
      { siteCode: req.siteCode },
      req.body,
      {
        new: true,
        upsert: true,
      },
    );
    res.json(infra);
  } catch (error) {
    res.status(400).json({ message: "Invalid data" });
  }
});

module.exports = router;
