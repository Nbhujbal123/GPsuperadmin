# Gram-P Website - Backend Connection Fix Guide

## Overview

This guide explains how to connect the Gram-P website frontend to the existing Panchayat backend with siteCode = "gram-p".

## Watchpack Error Fix (Windows)

**Issue:** `Watchpack Error (stats): Error: EINVAL: invalid argument, lstat 'C:\hiberfil.sys'`

**Solution:** Created `.env` file with `WATCHPACK_POLLING=true` to use polling instead of native file watching on Windows.

**Note:** This error is not critical and doesn't prevent the application from running. The `.env` file has been created to fix this issue.

## Database Verification

**Database:** `panchayat_system`  
**Connection:** `mongodb://127.0.0.1:27017`

**Collections:**
- `admins` - Admin users
- `messages` - Public messages
- `members` - Ward members
- `adminnotices` - Admin notices (with siteCode filtering)
- `schemes` - Public schemes
- `contactmessages` - Contact messages
- `adminschemes` - Admin schemes (with siteCode filtering)
- `admincontactmessages` - Admin contact messages
- `infrastructures` - Infrastructure data
- `media` - Media files
- `services` - Services data
- `galleries` - Public gallery
- `admingalleries` - Admin gallery (with siteCode filtering)
- `villagestats` - Village statistics
- `meetings` - Meeting records
- `wardmembers` - Ward members
- `notices` - Public notices
- `contacts` - Contact information
- `adminstructures` - Admin structure data
- `officebearers` - Office bearers

**Important:** There are TWO collections for each data type:
- Public collection (e.g., `notices`) - For public website
- Admin collection (e.g., `adminnotices`) - For admin panel with siteCode filtering

**Data Verification:**
- Admin notices count: 1
- Sample notice ID: `697f33c9dd9ff676f0986289`
- Sample notice siteCode: `gram-p`

**How to view data in MongoDB:**

**Option 1: Using MongoDB Compass (GUI)**
1. Open MongoDB Compass
2. Connect to: `mongodb://127.0.0.1:27017`
3. Select database: `panchayat_system`
4. Browse collections: `adminnotices`, `adminschemes`, `admingalleries`, etc.

**Option 2: Using MongoDB Shell (CLI)**
1. Open terminal and run: `mongo`
2. Run: `use panchayat_system`
3. Run: `db.adminnotices.find()` - View admin notices
4. Run: `db.adminschemes.find()` - View admin schemes
5. Run: `db.admingalleries.find()` - View admin gallery

**Note:** Data IS being saved to the database correctly. The admin panel fetches from `adminnotices` collection, which is the correct collection for admin operations.

## Issues Found

### 1. AdminLogin.jsx - Invalid data.siteCode reference

**File:** `src/components/admin/AdminLogin.jsx`  
**Issue:** Line 34 tries to save `data.siteCode` from login response, but backend only returns `{ token }`  
**Fix:** Remove the line that tries to save `data.siteCode`

### 2. Public API calls missing siteCode parameter

**Files affected:**

- `src/components/common/Notices.js` - Line 11
- `src/components/common/Gallery.js` - Line 13
- `src/components/admin/AdminSchemes.jsx` - Line 31

**Issue:** Public endpoints don't include `?siteCode=gram-p` query parameter

### 3. AdminSchemes.jsx - Authorization header on public endpoint

**File:** `src/components/admin/AdminSchemes.jsx`  
**Issue:** Line 31 sends Authorization header to public `/api/schemes` endpoint  
**Fix:** Remove Authorization header from public endpoint fetch

## Required Changes

### Change 1: Fix AdminLogin.jsx

**Location:** `src/components/admin/AdminLogin.jsx`  
**Lines to change:** 32-35

**Current code:**

```javascript
// ✅ SAVE AUTH DATA
localStorage.setItem("token", data.token);
localStorage.setItem("siteCode", data.siteCode);
localStorage.setItem("username", data.username);
```

**Fixed code:**

```javascript
// ✅ SAVE AUTH DATA
localStorage.setItem("token", data.token);
// siteCode is injected by backend from JWT token, not from login response
localStorage.setItem("username", data.username || username);
```

### Change 2: Fix Notices.js

**Location:** `src/components/common/Notices.js`  
**Line to change:** 11

**Current code:**

```javascript
fetch("/api/notices");
```

**Fixed code:**

```javascript
fetch("http://localhost:54112/api/notices?siteCode=gram-p");
```

### Change 3: Fix Gallery.js

**Location:** `src/components/common/Gallery.js`  
**Line to change:** 13

**Current code:**

```javascript
fetch("http://localhost:54112/api/gallery");
```

**Fixed code:**

```javascript
fetch("http://localhost:54112/api/gallery?siteCode=gram-p");
```

### Change 4: Fix AdminSchemes.jsx

**Location:** `src/components/admin/AdminSchemes.jsx`  
**Lines to change:** 28-35

**Current code:**

```javascript
const token = localStorage.getItem("token");
const response = await fetch("http://localhost:54112/api/schemes", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```

**Fixed code:**

```javascript
const response = await fetch(
  "http://localhost:54112/api/schemes?siteCode=gram-p",
);
```

## Additional Files to Check

These files may also need similar fixes:

- `src/components/common/Contact.js` - Check for `/api/contact` calls
- `src/components/common/VisionMission.js` - Check for `/api/vision-mission` calls
- `src/components/common/Services.js` - Check for `/api/services` calls
- `src/pages/Schemes.jsx` - Check for `/api/schemes` calls
- `src/pages/Gallery.jsx` - Check for `/api/gallery` calls
- `src/pages/Notices.jsx` - Check for `/api/notices` calls

## Backend API Endpoints Reference

### Public Endpoints (require ?siteCode=gram-p)

- `GET /api/notices?siteCode=gram-p` - Get public notices
- `GET /api/schemes?siteCode=gram-p` - Get public schemes
- `GET /api/gallery?siteCode=gram-p` - Get public gallery
- `GET /api/contact?siteCode=gram-p` - Get contact info
- `GET /api/vision-mission?siteCode=gram-p` - Get vision/mission
- `GET /api/services?siteCode=gram-p` - Get services
- `GET /api/media?siteCode=gram-p` - Get media
- `GET /api/meetings?siteCode=gram-p` - Get meetings
- `GET /api/office-bearers?siteCode=gram-p` - Get office bearers
- `GET /api/ward-members?siteCode=gram-p` - Get ward members
- `GET /api/village-stats?siteCode=gram-p` - Get village stats
- `GET /api/infrastructure?siteCode=gram-p` - Get infrastructure

### Admin Endpoints (require Bearer token, siteCode injected by backend)

- `POST /api/auth/login` - Login (returns token)
- `GET /api/admin/notices` - Get admin notices
- `POST /api/admin/notices` - Create notice
- `PUT /api/admin/notices/:id` - Update notice
- `DELETE /api/admin/notices/:id` - Delete notice
- `GET /api/admin/schemes` - Get admin schemes
- `PUT /api/admin/schemes` - Update schemes
- `GET /api/admin/gallery` - Get admin gallery
- `POST /api/admin/gallery` - Upload image
- `DELETE /api/admin/gallery/:id` - Delete image
- `GET /api/admin/contact/messages` - Get contact messages
- `PUT /api/admin/contact/messages/:id/read` - Mark as read
- `DELETE /api/admin/contact/messages/:id` - Delete message

## Important Notes

1. **siteCode is NOT sent from frontend** - The backend injects siteCode from the JWT token
2. **Admin endpoints use Bearer token** - All `/api/admin/*` endpoints require authentication
3. **Public endpoints use query parameter** - All public endpoints should include `?siteCode=gram-p`
4. **No separate backend needed** - Gram-P uses the same backend as admin-panel

## Testing After Fixes

1. Start the backend server:

```bash
cd backend
node server.js
```

2. Start the Gram-P frontend:

```bash
cd "Gram-Panchaat_3rd _Final"
npm start
```

3. Test login:
   - Navigate to `http://localhost:3000/admin/login`
   - Login with username: `admin`, password: `admin123`
   - Should redirect to admin dashboard

4. Test public pages:
   - Navigate to `http://localhost:3000/`
   - Check if notices, gallery, and other content loads correctly
   - All data should be filtered by siteCode `gram-p`

5. Test admin pages:
   - Try adding/editing notices, schemes, gallery
   - All operations should work with backend-injected siteCode

## Summary

The Gram-P website is already configured to use the correct backend URL (`http://localhost:54112`). The main issues are:

1. **AdminLogin.jsx** - Trying to save non-existent `data.siteCode` from login response
2. **Public API calls** - Missing `?siteCode=gram-p` query parameter
3. **AdminSchemes.jsx** - Sending Authorization header to public endpoint

After applying these fixes, the Gram-P website will work correctly with the shared Panchayat backend using siteCode `gram-p`.
