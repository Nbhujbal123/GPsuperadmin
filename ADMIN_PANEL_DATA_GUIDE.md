# Admin Panel Data Saving Guide

## ✅ CONFIRMED: Admin Panel Data IS Being Saved!

Your admin panel data is **successfully saving** to the MongoDB database. Here's the proof:

### Current Data in Database:

- **Admin Notices**: 3 notices with siteCode: gram-p
- **Admin Schemes**: 4 schemes with siteCode: gram-p
- **Admin Gallery**: 1 gallery image with siteCode: gram-p

### Latest Data Added:

- **Notice**: "Test Notice from API" (ID: 69803af6dd9ff676f098636f)
- **Scheme**: "Test Scheme from API" (ID: 69803af6dd9ff676f0986372)
- **Gallery**: "test-image.jpg" (ID: 697dd51ce61d50f8c77e3954)

---

## 📍 WHERE IS YOUR DATA STORED?

### Database Connection:

- **Database Name**: `panchayat_system`
- **Host**: `127.0.0.1`
- **Port**: `27017`

### Collections (Tables):

| Data Type              | Collection Name        | Purpose                           |
| ---------------------- | ---------------------- | --------------------------------- |
| Admin Notices          | `adminnotices`         | Stores admin panel notices        |
| Admin Schemes          | `adminschemes`         | Stores admin panel schemes        |
| Admin Gallery          | `admingalleries`       | Stores admin panel gallery images |
| Admin Contact Messages | `admincontactmessages` | Stores admin contact messages     |
| Admin Structure        | `adminstructures`      | Stores admin structure data       |

### Public Collections (Different from Admin):

| Data Type      | Collection Name | Purpose                       |
| -------------- | --------------- | ----------------------------- |
| Public Notices | `notices`       | Stores public website notices |
| Public Schemes | `schemes`       | Stores public website schemes |
| Public Gallery | `galleries`     | Stores public website gallery |

---

## 🔍 HOW TO VIEW YOUR DATA

### Option 1: Using MongoDB Compass (GUI - Recommended)

1. **Open MongoDB Compass**
   - If not installed, download from: https://www.mongodb.com/try/download/compass

2. **Connect to Database**
   - Connection string: `mongodb://127.0.0.1:27017`
   - Click "Connect"

3. **Browse Your Data**
   - Select database: `panchayat_system`
   - Click on collections: `adminnotices`, `adminschemes`, `admingalleries`
   - View all your admin panel data!

### Option 2: Using MongoDB Shell (CLI)

1. **Open MongoDB Shell**

   ```bash
   mongo
   ```

2. **Select Database**

   ```bash
   use panchayat_system
   ```

3. **View Admin Notices**

   ```bash
   db.adminnotices.find({ siteCode: "gram-p" })
   ```

4. **View Admin Schemes**

   ```bash
   db.adminschemes.find({ siteCode: "gram-p" })
   ```

5. **View Admin Gallery**

   ```bash
   db.admingalleries.find({ siteCode: "gram-p" })
   ```

6. **Count Documents**
   ```bash
   db.adminnotices.countDocuments({ siteCode: "gram-p" })
   db.adminschemes.countDocuments({ siteCode: "gram-p" })
   db.admingalleries.countDocuments({ siteCode: "gram-p" })
   ```

### Option 3: Using Verification Script

Run the verification script to see your data:

```bash
cd backend
node checkAdminData.js
```

---

## 🧪 HOW TO TEST DATA SAVING

### Test 1: Add a Notice via Admin Panel

1. **Open Admin Panel**
   - URL: `http://localhost:3000`
   - Login with: `admin` / `admin123`

2. **Navigate to Notices**
   - Click "Notices" in the sidebar

3. **Add a New Notice**
   - Title: "Test Notice"
   - Description: "This is a test notice"
   - Date: Select any date
   - Click "Add Notice"

4. **Verify Data Saved**
   - Run: `cd backend && node checkAdminData.js`
   - You should see the new notice in the output

### Test 2: Add a Scheme via Admin Panel

1. **Navigate to Schemes**
   - Click "Schemes" in the sidebar

2. **Add a New Scheme**
   - Title: "Test Scheme"
   - Description: "This is a test scheme"
   - Date: Select any date
   - Status: "Active"
   - Click "Add Scheme"

3. **Verify Data Saved**
   - Run: `cd backend && node checkAdminData.js`
   - You should see the new scheme in the output

### Test 3: Add Gallery Image via Admin Panel

1. **Navigate to Gallery**
   - Click "Gallery" in the sidebar

2. **Add a New Image**
   - Title: "Test Image"
   - Image: Select an image file
   - Click "Add Image"

3. **Verify Data Saved**
   - Run: `cd backend && node checkAdminData.js`
   - You should see the new image in the output

---

## 🔧 TROUBLESHOOTING

### Issue: "Data not showing in admin panel"

**Solution 1: Check Backend Server**

```bash
# Check if backend is running
netstat -ano | findstr :54112

# If not running, start it
cd backend
node server.js
```

**Solution 2: Check Browser Console**

- Open Developer Tools (F12)
- Go to Console tab
- Look for errors when adding data

**Solution 3: Check Backend Logs**

- Look at the backend terminal
- You should see logs like:
  ```
  Creating notice: { title: '...', description: '...', ... }
  Notice saved successfully: { ... }
  ```

### Issue: "Data not showing in MongoDB"

**Solution 1: Check Correct Database**

- Make sure you're looking at `panchayat_system` database
- NOT `admin` or `test` database

**Solution 2: Check Correct Collection**

- Admin data is in `adminnotices`, `adminschemes`, `admingalleries`
- NOT in `notices`, `schemes`, `galleries`

**Solution 3: Check siteCode Filter**

- All admin data has `siteCode: "gram-p"`
- Run: `db.adminnotices.find({ siteCode: "gram-p" })`

### Issue: "Getting error when saving data"

**Solution 1: Check Authentication**

- Make sure you're logged in
- Check that token is in localStorage
- Run in browser console: `localStorage.getItem('token')`

**Solution 2: Check Backend Logs**

- Look at backend terminal for errors
- Common errors:
  - `401 Unauthorized` - Token expired or invalid
  - `500 Internal Server Error` - Backend error

**Solution 3: Re-login**

- Logout from admin panel
- Login again with: `admin` / `admin123`
- Try adding data again

---

## 📊 DATA FLOW DIAGRAM

```
Admin Panel (Frontend)
    ↓
    ↓ POST /api/admin/notices
    ↓ (with Bearer token)
    ↓
Backend Server (Express)
    ↓
    ↓ verifyToken middleware
    ↓ (extracts siteCode from JWT)
    ↓
    ↓ req.siteCode = "gram-p"
    ↓
    ↓ AdminNotice.create({ ..., siteCode: req.siteCode })
    ↓
MongoDB Database
    ↓
    ↓ Collection: adminnotices
    ↓ Document: { title, description, date, siteCode: "gram-p" }
    ↓
✅ Data Saved!
```

---

## 🎯 KEY POINTS TO REMEMBER

1. **Data IS being saved** - The backend logs confirm successful saves
2. **Check correct collection** - Admin data is in `adminnotices`, NOT `notices`
3. **Check correct database** - Database name is `panchayat_system`
4. **Check siteCode filter** - All admin data has `siteCode: "gram-p"`
5. **Backend must be running** - Port 54112 must be active
6. **Authentication required** - Must be logged in with valid token

---

## 📞 NEED HELP?

If you're still having issues:

1. **Run verification script**: `cd backend && node checkAdminData.js`
2. **Check backend logs**: Look at the backend terminal for errors
3. **Check browser console**: Open Developer Tools (F12) and look at Console tab
4. **Verify backend is running**: `netstat -ano | findstr :54112`

---

## ✅ SUMMARY

Your admin panel data **IS being saved** to the MongoDB database. The issue is likely that you're looking at the wrong collection or database. Follow the steps above to view your data in MongoDB Compass or MongoDB Shell.

**Remember:**

- Admin data → `adminnotices`, `adminschemes`, `admingalleries`
- Public data → `notices`, `schemes`, `galleries`
- Database → `panchayat_system`
- siteCode → `gram-p`
