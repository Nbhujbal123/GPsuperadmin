# Quick Data Reference

## 🎯 YOUR DATA IS SAVED HERE!

### Database Connection

```
Host: 127.0.0.1
Port: 27017
Database: panchayat_system
```

### Admin Panel Data Collections

| What You Add     | Collection Name        | Query to View                                          |
| ---------------- | ---------------------- | ------------------------------------------------------ |
| Notices          | `adminnotices`         | `db.adminnotices.find({ siteCode: "gram-p" })`         |
| Schemes          | `adminschemes`         | `db.adminschemes.find({ siteCode: "gram-p" })`         |
| Gallery Images   | `admingalleries`       | `db.admingalleries.find({ siteCode: "gram-p" })`       |
| Contact Messages | `admincontactmessages` | `db.admincontactmessages.find({ siteCode: "gram-p" })` |

### Current Data Count

- ✅ **3 Notices** in `adminnotices`
- ✅ **4 Schemes** in `adminschemes`
- ✅ **1 Gallery Image** in `admingalleries`

---

## 🔍 HOW TO VIEW YOUR DATA (3 Options)

### Option 1: MongoDB Compass (Easiest)

1. Open MongoDB Compass
2. Connect to: `mongodb://127.0.0.1:27017`
3. Select database: `panchayat_system`
4. Click on: `adminnotices`, `adminschemes`, `admingalleries`

### Option 2: MongoDB Shell

```bash
# Open MongoDB shell
mongo

# Select database
use panchayat_system

# View notices
db.adminnotices.find({ siteCode: "gram-p" })

# View schemes
db.adminschemes.find({ siteCode: "gram-p" })

# View gallery
db.admingalleries.find({ siteCode: "gram-p" })
```

### Option 3: Verification Script

```bash
cd backend
node checkAdminData.js
```

---

## ⚠️ COMMON MISTAKES

### ❌ WRONG: Looking in `notices` collection

```bash
db.notices.find()  # This is PUBLIC collection, NOT admin data!
```

### ✅ CORRECT: Looking in `adminnotices` collection

```bash
db.adminnotices.find({ siteCode: "gram-p" })  # This is ADMIN collection!
```

### ❌ WRONG: Looking in wrong database

```bash
use admin  # Wrong database!
use test   # Wrong database!
```

### ✅ CORRECT: Looking in correct database

```bash
use panchayat_system  # Correct database!
```

---

## 📊 DATA FLOW

```
You add notice in Admin Panel
    ↓
Frontend sends: POST /api/admin/notices
    ↓
Backend receives: { title, description, date }
    ↓
Backend adds: siteCode = "gram-p" (from JWT token)
    ↓
Backend saves to: adminnotices collection
    ↓
✅ Data saved in MongoDB!
```

---

## 🧪 TEST IT YOURSELF

### Step 1: Add a Notice

1. Open Admin Panel: `http://localhost:3000`
2. Login: `admin` / `admin123`
3. Go to Notices
4. Add a new notice
5. Click "Add Notice"

### Step 2: Verify It's Saved

```bash
cd backend
node checkAdminData.js
```

You should see your new notice in the output!

---

## 🔧 IF DATA NOT SHOWING

### Check 1: Backend Running?

```bash
netstat -ano | findstr :54112
```

Should show: `TCP 0.0.0.0:54112 LISTENING`

### Check 2: Logged In?

Open browser console (F12) and run:

```javascript
localStorage.getItem("token");
```

Should show a JWT token (long string)

### Check 3: Backend Logs?

Look at backend terminal, you should see:

```
Creating notice: { title: '...', description: '...', ... }
Notice saved successfully: { ... }
```

---

## 📞 STILL HAVING ISSUES?

1. Run: `cd backend && node checkAdminData.js`
2. Check backend terminal for errors
3. Check browser console (F12) for errors
4. Make sure you're looking at `adminnotices` NOT `notices`

---

## ✅ SUMMARY

**Your data IS being saved!** You just need to look in the right place:

- **Database**: `panchayat_system`
- **Collections**: `adminnotices`, `adminschemes`, `admingalleries`
- **Filter**: `{ siteCode: "gram-p" }`

Use MongoDB Compass to easily view your data!


