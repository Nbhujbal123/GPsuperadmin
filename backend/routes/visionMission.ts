// @ts-nocheck
const express = require("express");
const mongoose = require("mongoose");
const verifyToken = require("../middleware/auth");
const router = express.Router();

// Get VisionMission data (protected)
router.get("/", verifyToken, async (req, res) => {
  try {
    const db = mongoose.connection.db;
    const collection = db.collection("visionmissions");

    let visionMission = await collection.findOne({
      siteCode: req.siteCode,
    });
    if (!visionMission) {
      // Create default data if none exists
      visionMission = {
        siteCode: req.siteCode,
        vision: {
          title: "Vision",
          content:
            "To transform Tandgaon into a self-reliant model village ensuring sustainable infrastructure, transparency, and inclusive development.",
        },
        mission: {
          title: "Mission",
          content:
            "Deliver efficient public services, implement government schemes effectively, and strengthen citizen participation in governance.",
        },
        coreValues: {
          title: "Core Values",
          values: [
            "Transparency",
            "Accountability",
            "Community Welfare",
            "Sustainable Growth",
          ],
        },
        tagline: '"Together we live, together we grow!"',
      };
      await collection.insertOne(visionMission);
    }
    res.json(visionMission);
  } catch (error) {
    console.error("VisionMission GET error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Update VisionMission data (protected)
router.put("/", verifyToken, async (req, res) => {
  console.log("PUT request received with body:", req.body);

  try {
    const db = mongoose.connection.db;
    const collection = db.collection("visionmissions");

    // Just save whatever is sent
    const dataToSave = req.body || {
      vision: { title: "Vision", content: "Default" },
      mission: { title: "Mission", content: "Default" },
      coreValues: { title: "Core Values", values: ["Default"] },
      tagline: "Default",
    };

    // Add siteCode to dataToSave
    dataToSave.siteCode = req.siteCode;

    // Remove _id from dataToSave to avoid immutable field error
    delete dataToSave._id;

    console.log("Saving data:", dataToSave);

    await collection.replaceOne({ siteCode: req.siteCode }, dataToSave, {
      upsert: true,
    });

    const saved = await collection.findOne({ siteCode: req.siteCode });
    console.log("Data saved successfully:", saved);

    res.json(saved);
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ message: "Database error", error: error.message });
  }
});

module.exports = router;
