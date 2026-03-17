# Admin Panel - Complete Setup Guide

## ✅ System Status

All components are working correctly:

- ✅ MongoDB is running
- ✅ Backend server is running on port 54112
- ✅ Admin user is created and configured
- ✅ Database collections are properly set up
- ✅ API endpoints are working correctly
- ✅ Data is being saved with proper siteCode
- ✅ All route files have been fixed (req.user.siteCode → req.siteCode)

## 🔐 Login Credentials

**Username:** `admin`  
**Password:** `admin123`  
**Site Code:** `gram-p`

## 📊 Database Collections

The following collections are available in the database:

### Admin Collections (with siteCode filtering)

- `admins` - Admin users
- `adminnotices` - Admin notices
- `adminschemes` - Admin schemes
- `admingalleries` - Admin gallery images
- `admincontactmessages` - Admin contact messages
- `adminstructures` - Admin structure data

### Public Collections

- `notices` - Public notices
- `schemes` - Public schemes
- `galleries` - Public gallery images
- `contacts` - Contact messages
- `infrastructures` - Infrastructure data
- `media` - Media files
- `meetings` - Meeting records
- `services` - Services information
- `villagestats` - Village statistics
- `officebearers` - Office bearers
- `wardmembers` - Ward members

## 🚀 How to Use the Admin Panel

### 1. Start the Backend Server

```bash
cd backend
node server.js
```

The backend will start on `http://localhost:54112`

### 2. Start the Admin Panel

```bash
cd admin-panel
npm start
```

The admin panel will open in your browser (usually at `http://localhost:3000`)

### 3. Login

- Enter username: `admin`
- Enter password: `admin123`
- Click Login

### 4. Add Data

#### Adding Notices

1. Navigate to the Notices section
2. Fill in the form:
   - Title: Notice title
   - Description: Notice description
   - Date: Notice date
3. Click "Add Notice"
4. The notice will be saved with siteCode `gram-p`

#### Adding Schemes

1. Navigate to the Schemes section
2. Fill in the form:
   - Title: Scheme title
   - Description: Scheme description
   - Date: Scheme date
   - Status: Active/Inactive
3. Click "Add Scheme"
4. The scheme will be saved with siteCode `gram-p`

#### Adding Gallery Images

1. Navigate to the Gallery section
2. Click "Choose File" to select an image
3. Click "Upload"
4. The image will be saved with siteCode `gram-p`

## 🔧 Troubleshooting

### Issue: "Invalid credentials" error

**Solution:** Run the admin creation script:

```bash
cd backend
node createAdmin.js
```

### Issue: Data not saving to database

**Solution:**

1. Check if MongoDB is running: `tasklist | findstr mongod`
2. Check if backend server is running: `netstat -ano | findstr :54112`
3. Restart the backend server if needed

### Issue: Cannot connect to backend

**Solution:**

1. Verify backend is running on port 54112
2. Check the API base URL in `admin-panel/src/api.js` - it should be `http://localhost:54112`
3. Check browser console for CORS errors

### Issue: 401 Unauthorized or 500 Internal Server Error

**Solution:**

1. This was caused by incorrect `req.user.siteCode` references in route files
2. All route files have been fixed to use `req.siteCode` instead
3. Restart the backend server to apply changes:

```bash
# Kill existing backend process
taskkill /F /PID <PID>

# Start backend again
cd backend
node server.js
```

### Issue: "Cannot read properties of undefined (reading 'siteCode')"

**Solution:**

1. This error occurs when routes try to access `req.siteCode` without authentication
2. Ensure the route uses the `verifyToken` middleware
3. All protected routes should have `verifyToken` as the second parameter

## 📝 API Endpoints

### Authentication

- `POST /api/auth/login` - Login and get JWT token

### Admin Notices

- `GET /api/admin/notices` - Get all notices (filtered by siteCode)
- `POST /api/admin/notices` - Create new notice
- `PUT /api/admin/notices/:id` - Update notice
- `DELETE /api/admin/notices/:id` - Delete notice

### Admin Schemes

- `GET /api/admin/schemes` - Get all schemes (filtered by siteCode)
- `POST /api/admin/schemes` - Create new scheme
- `PUT /api/admin/schemes/:id` - Update scheme
- `DELETE /api/admin/schemes/:id` - Delete scheme

### Admin Gallery

- `GET /api/admin/gallery` - Get all images (filtered by siteCode)
- `POST /api/admin/gallery` - Upload new image
- `DELETE /api/admin/gallery/:id` - Delete image

## 🔒 Security Features

- JWT-based authentication
- All admin routes require valid token
- siteCode filtering ensures data isolation
- Passwords are hashed using bcrypt
- CORS enabled for frontend-backend communication

## 🛠️ Recent Fixes Applied

### Fixed: req.user.siteCode → req.siteCode

All route files were using `req.user.siteCode` which was incorrect. The authentication middleware sets `req.siteCode`, not `req.user.siteCode`. This has been fixed in the following files:

- ✅ adminContactMessages.js (2 fixes)
- ✅ adminDashboard.js (4 fixes)
- ✅ gallery.js (3 fixes)
- ✅ infrastructure.js (2 fixes)
- ✅ media.js (3 fixes)
- ✅ meetings.js (3 fixes)
- ✅ notices.js (3 fixes)
- ✅ officeBearers.js (3 fixes)
- ✅ services.js (2 fixes)
- ✅ villageStats.js (2 fixes)
- ✅ wardMembers.js (2 fixes)
- ✅ schemes.js (2 fixes)
- ✅ contact.js (5 fixes)
- ✅ visionMission.js (3 fixes)

**Total:** 37 fixes across 14 route files

### Fixed: Admin Creation Script

Updated [`backend/createAdmin.js`](backend/createAdmin.js:1) to:

- Handle existing admin users properly
- Add better error handling
- Include database verification
- Display detailed success information

### Created Diagnostic Scripts

- [`backend/checkDatabase.js`](backend/checkDatabase.js:1) - Verify database connection and collections
- [`backend/testAddData.js`](backend/testAddData.js:1) - Test data saving to database
- [`backend/testAPI.js`](backend/testAPI.js:1) - Test all API endpoints
- [`backend/fixSiteCode.js`](backend/fixSiteCode.js:1) - Automated fix for req.user.siteCode issues

## 📦 File Structure

```
GRAM-PANCHAYAT-NANDINI-NEW-New/
├── backend/
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication middleware
│   ├── uploads/         # Uploaded files
│   ├── server.js        # Backend server
│   ├── .env            # Environment variables
│   ├── createAdmin.js  # Admin creation script
│   ├── checkDatabase.js # Database check script
│   └── testAPI.js      # API test script
└── admin-panel/
    ├── src/
    │   ├── components/  # React components
    │   ├── api.js      # API configuration
    │   └── App.js      # Main app component
    └── package.json    # Frontend dependencies
```

## ✅ Verification

To verify everything is working correctly, run:

```bash
cd backend
node testAPI.js
```

This will test all API endpoints and confirm data is being saved correctly.

## 📞 Support

If you encounter any issues:

1. Check the backend server logs
2. Check the browser console for errors
3. Verify MongoDB is running
4. Run the diagnostic scripts in the backend folder
