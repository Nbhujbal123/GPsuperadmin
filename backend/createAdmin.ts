// @ts-nocheck
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");
require("dotenv").config();

async function createAdmin() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
    );
    console.log("Connected to MongoDB successfully!");

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ username: "admin" });
    
    if (existingAdmin) {
      console.log("Admin user already exists. Updating password and siteCode...");
      const hashedPassword = await bcrypt.hash("admin123", 10);
      existingAdmin.password = hashedPassword;
      existingAdmin.siteCode = "gram-p";
      await existingAdmin.save();
      console.log("Admin updated successfully!");
    } else {
      console.log("Creating new admin user...");
      const hashedPassword = await bcrypt.hash("admin123", 10);
      const admin = new Admin({
        username: "admin",
        password: hashedPassword,
        siteCode: "gram-p",
      });
      await admin.save();
      console.log("Admin created successfully!");
    }

    // Verify the admin was saved
    const savedAdmin = await Admin.findOne({ username: "admin" });
    if (savedAdmin) {
      console.log("\n=== Admin Credentials ===");
      console.log("Username: admin");
      console.log("Password: admin123");
      console.log("Site Code: gram-p");
      console.log("\n=== Database Verification ===");
      console.log("Admin found in database:", {
        username: savedAdmin.username,
        siteCode: savedAdmin.siteCode,
        hasPassword: !!savedAdmin.password,
        id: savedAdmin._id
      });
    } else {
      console.log("ERROR: Admin not found in database after save attempt!");
    }
    
    process.exit();
  } catch (error) {
    console.log("Error:", error);
    process.exit(1);
  }
}

createAdmin();
