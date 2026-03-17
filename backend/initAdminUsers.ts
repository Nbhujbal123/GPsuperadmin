// @ts-nocheck
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");
require("dotenv").config();

async function initAdminUsers() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
    );
    console.log("Connected to MongoDB successfully!");

    // Define admin users to create
    const adminUsers = [
      {
        username: "admin",
        password: "admin123",
        siteCode: "gramp"
      },
      {
        username: "panchayat",
        password: "panchayat123",
        siteCode: "panchayat"
      }
    ];

    for (const userData of adminUsers) {
      const { username, password, siteCode } = userData;
      
      // Check if admin already exists
      const existingAdmin = await Admin.findOne({ username });
      
      if (existingAdmin) {
        console.log(`Admin '${username}' already exists. Updating password and siteCode...`);
        const hashedPassword = await bcrypt.hash(password, 10);
        existingAdmin.password = hashedPassword;
        existingAdmin.siteCode = siteCode;
        await existingAdmin.save();
        console.log(`✅ Admin '${username}' updated successfully!`);
      } else {
        console.log(`Creating new admin user '${username}'...`);
        const hashedPassword = await bcrypt.hash(password, 10);
        const admin = new Admin({
          username,
          password: hashedPassword,
          siteCode
        });
        await admin.save();
        console.log(`✅ Admin '${username}' created successfully!`);
      }
    }

    // Verify all admins were created
    console.log("\n=== Verification ===");
    const allAdmins = await Admin.find({});
    console.log(`Total admins in database: ${allAdmins.length}`);
    
    for (const admin of allAdmins) {
      console.log(`- Username: ${admin.username}, SiteCode: ${admin.siteCode}`);
    }

    console.log("\n=== Admin Credentials ===");
    console.log("1. Username: admin, Password: admin123, SiteCode: gramp");
    console.log("2. Username: panchayat, Password: panchayat123, SiteCode: panchayat");
    
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

initAdminUsers();
