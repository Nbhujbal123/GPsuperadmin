// @ts-nocheck
const mongoose = require("mongoose");
require("dotenv").config();

async function checkDatabase() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
    );
    console.log("✅ Connected to MongoDB successfully!");

    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();

    console.log("\n=== Available Collections ===");
    collections.forEach((col) => {
      console.log(`- ${col.name}`);
    });

    // Check admin user
    const Admin = require("./models/Admin");
    const admin = await Admin.findOne({ username: "admin" });
    console.log("\n=== Admin User ===");
    if (admin) {
      console.log("✅ Admin found:", {
        username: admin.username,
        siteCode: admin.siteCode,
        id: admin._id,
      });
    } else {
      console.log("❌ Admin not found!");
    }

    // Check notices collection
    const AdminNotice = require("./models/AdminNotice");
    const notices = await AdminNotice.find({});
    console.log("\n=== Notices Collection ===");
    console.log(`Total notices: ${notices.length}`);
    if (notices.length > 0) {
      console.log("Sample notice:", notices[0]);
    }

    // Check schemes collection
    const AdminScheme = require("./models/AdminScheme");
    const schemes = await AdminScheme.find({});
    console.log("\n=== Schemes Collection ===");
    console.log(`Total schemes: ${schemes.length}`);
    if (schemes.length > 0) {
      console.log("Sample scheme:", schemes[0]);
    }

    // Check gallery collection
    const AdminGallery = require("./models/AdminGallery");
    const gallery = await AdminGallery.find({});
    console.log("\n=== Gallery Collection ===");
    console.log(`Total images: ${gallery.length}`);
    if (gallery.length > 0) {
      console.log("Sample image:", gallery[0]);
    }

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

checkDatabase();
