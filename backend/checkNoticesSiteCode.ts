// @ts-nocheck
const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/panchayat_system');

const Notice = require('./models/Notice');

async function checkNoticesSiteCode() {
  try {
    console.log('=== NOTICES WITH SITECODE VERIFICATION ===\n');

    // Check all notices with their siteCode
    console.log('1. Checking all notices with siteCode...');
    const notices = await Notice.find({});
    console.log(`   Found ${notices.length} notices in public collection`);
    
    if (notices.length > 0) {
      console.log('\n   Notices with siteCode:');
      notices.forEach((notice, index) => {
        console.log(`   ${index + 1}. Title: ${notice.title}`);
        console.log(`      siteCode: ${notice.siteCode || 'NOT SET'}`);
        console.log(`      ID: ${notice._id}`);
      });
    }

    // Check notices with siteCode: gram-p
    console.log('\n2. Checking notices with siteCode: gram-p...');
    const gramPNotices = await Notice.find({ siteCode: 'gram-p' });
    console.log(`   Found ${gramPNotices.length} notices with siteCode: gram-p`);

    // Check notices without siteCode
    console.log('\n3. Checking notices without siteCode...');
    const noSiteCodeNotices = await Notice.find({ siteCode: { $exists: false } });
    console.log(`   Found ${noSiteCodeNotices.length} notices without siteCode`);

    console.log('\n=== SUMMARY ===');
    if (gramPNotices.length > 0) {
      console.log('✅ Notices ARE being saved with siteCode: gram-p');
    } else {
      console.log('❌ No notices found with siteCode: gram-p');
    }
    
    if (noSiteCodeNotices.length > 0) {
      console.log(`⚠️  ${noSiteCodeNotices.length} notices without siteCode (should be 0)`);
    } else {
      console.log('✅ All notices have siteCode');
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

checkNoticesSiteCode();
