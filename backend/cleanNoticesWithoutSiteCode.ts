// @ts-nocheck
const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/panchayat_system');

const Notice = require('./models/Notice');

async function cleanNoticesWithoutSiteCode() {
  try {
    console.log('=== CLEANING NOTICES WITHOUT SITECODE ===\n');

    // Find notices without siteCode
    console.log('1. Finding notices without siteCode...');
    const noSiteCodeNotices = await Notice.find({ siteCode: { $exists: false }});
    console.log(`   Found ${noSiteCodeNotices.length} notices without siteCode`); 

    if (noSiteCodeNotices.length > 0) {
      console.log('\n2. Deleting notices without siteCode...');
      for (const notice of noSiteCodeNotices) {
        console.log(`   Deleting: ${notice.title} (ID: ${notice._id})`);
        await Notice.findByIdAndDelete(notice._id);
      }
      console.log(`   ✅ Deleted ${noSiteCodeNotices.length} notices without siteCode`);
    } else {
      console.log('\n2. No notices without siteCode found');
    }

    // Verify all notices now have siteCode
    console.log('\n3. Verifying all notices have siteCode...');
    const allNotices = await Notice.find({});
    const noticesWithSiteCode = await Notice.find({ siteCode: { $exists: true } });
    console.log(`   Total notices: ${allNotices.length}`);
    console.log(`   Notices with siteCode: ${noticesWithSiteCode.length}`);
    console.log(`   Notices without siteCode: ${allNotices.length - noticesWithSiteCode.length}`);

    console.log('\n=== SUMMARY ===');
    if (allNotices.length === noticesWithSiteCode.length) {
      console.log('✅ All notices now have siteCode!');
    } else {
      console.log(`⚠️  ${allNotices.length - noticesWithSiteCode.length} notices still without siteCode`);
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

cleanNoticesWithoutSiteCode();
