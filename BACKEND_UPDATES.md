# Backend Updates Summary

## Changes Made

### 1. Fixed MongoDB Connection ([`backend/server.js`](backend/server.js:15-20))

**Before:**

```javascript
mongoose.connect(
  process.env.MONGODB_URI || "mongodb://localhost:27017/gram_admin_data",
);
```

**After:**

```javascript
mongoose.connect(
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
);
```

**Changes:**

- Fixed environment variable name from `MONGODB_URI` to `MONGO_URI` (matches [`.env`](backend/.env:1))
- Updated default connection string to use `127.0.0.1` instead of `localhost`
- Updated database name from `gram_admin_data` to `panchayat_system`

**Result:** Backend now correctly uses the MongoDB connection string from [`.env`](backend/.env:1) file.

---

### 2. Updated Admin Model for Backward Compatibility ([`backend/models/Admin.js`](backend/models/Admin.js:1))

**Before:**

```javascript
const adminSchema = new mongoose.Schema({
  username: String,
  password: String,
  siteCode: {
    type: String,
    required: true,
  },
});
```

**After:**

```javascript
const adminSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  siteCode: {
    type: String,
    default: "gram-p", // Default site code for backward compatibility
  },
});
```

**Changes:**

- Made `username` and `password` required fields
- Removed `required: true` from `siteCode` to avoid breaking existing admins
- Added `default: "gram-p"` to `siteCode` for backward compatibility
- Existing admins without `siteCode` will automatically get "gram-p" as default

**Result:** Existing admin accounts will continue to work without modification. New admins will have `siteCode` set to "gram-p" by default.

---

## Database Configuration

### Current Setup ([`backend/.env`](backend/.env:1))

```
MONGO_URI=mongodb://127.0.0.1:27017/panchayat_system
JWT_SECRET=supersecretkey
PORT=54112
```

### Single Database Connection

✅ **Only ONE MongoDB connection** is created in [`server.js`](backend/server.js:15-20)
✅ **No multiple connections** - All routes reuse the same mongoose connection
✅ **Connection is established once** at server startup

---

## Backend Architecture Overview

### MongoDB Connection

- **Location**: [`backend/server.js`](backend/server.js:15-20)
- **Database**: `panchayat_system`
- **Host**: `127.0.0.1:27017`
- **Connection**: Single connection, reused by all routes

### Login Logic

- **File**: [`backend/routes/auth.js`](backend/routes/auth.js:1)
- **Endpoint**: `POST /api/auth/login`
- **Authentication**: JWT tokens with 1-day expiration
- **Multi-site Support**: Each admin has a `siteCode` for site-specific data

### Notices Logic

- **File**: [`backend/routes/notices.js`](backend/routes/notices.js:1)
- **Public Endpoint**: `GET /api/notices` (no auth required)
- **Protected Endpoints**: POST, PUT, DELETE (require JWT token)
- **Multi-site Support**: Filters by `siteCode`

### Database Models

All models in [`backend/models/`](backend/models/) directory:

- **Admin** - User authentication
- **Notice** - Public notices
- **Contact** - Contact page info
- **Message** - Contact form submissions
- **Gallery** - Photo gallery
- **Schemes** - Government schemes
- **VisionMission** - Vision & Mission data
- And 10+ additional models for various features

---

## Key Features

### Multi-Site Support

- All data models include `siteCode` field
- Admin users are assigned to specific sites
- All CRUD operations filter by `siteCode`
- Default site code: `"gram-p"`

### Authentication

- JWT-based authentication
- Token includes `adminId` and `siteCode`
- Protected routes use `verifyToken` middleware
- Token expires in 1 day

### File Uploads

- Uses `multer` middleware
- Uploads stored in [`backend/uploads/`](backend/uploads/) directory
- Served statically via `/uploads` route
- Supports image uploads for gallery and schemes

---

## Testing the Updates

### 1. Verify MongoDB Connection

Start the backend server:

```bash
cd backend
npm start
```

Expected output:

```
MongoDB connected
Server running on port 54112
```

### 2. Test Login Endpoint

```bash
curl -X POST http://localhost:54112/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password"}'
```

Expected response:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Test Notices Endpoint

```bash
curl http://localhost:54112/api/notices
```

Expected response:

```json
[
  {
    "_id": "...",
    "title": "Notice Title",
    "description": "Notice Description",
    "date": "2024-01-01T00:00:00.000Z",
    "siteCode": "gram-p",
    "createdAt": "...",
    "updatedAt": "..."
  }
]
```

---

## Backward Compatibility

### Existing Admins

✅ Existing admin accounts without `siteCode` will work
✅ They will automatically get `siteCode: "gram-p"` as default
✅ No data migration required

### Existing Data

✅ All existing data in database will continue to work
✅ No schema changes that break existing documents
✅ Default values ensure smooth transition

---

## Next Steps

1. **Start MongoDB Service** (if not running)

   ```bash
   # Windows
   net start MongoDB

   # Or use MongoDB Atlas connection string in .env
   ```

2. **Start Backend Server**

   ```bash
   cd backend
   npm start
   ```

3. **Start Frontend Server** (in separate terminal)

   ```bash
   cd "Gram-Panchaat_3rd _Final"
   npm run dev
   ```

4. **Test the Application**
   - Open http://localhost:3000
   - Try logging in at http://localhost:3000/admin/login
   - Verify notices, gallery, and other features work

---

## Troubleshooting

### MongoDB Connection Failed

**Error**: `MongoDB connected` not shown

**Solutions**:

1. Check MongoDB is running: `netstat -ano | findstr :27017`
2. Verify connection string in [`.env`](backend/.env:1)
3. Check MongoDB service status: `sc query MongoDB`

### Port Already in Use

**Error**: `EADDRINUSE: address already in use :::54112`

**Solutions**:

1. Find and kill process: `netstat -ano | findstr :54112`
2. Kill process: `taskkill /PID <PID> /F`
3. Or change port in [`.env`](backend/.env:3)

### Login Failed

**Error**: `Invalid credentials`

**Solutions**:

1. Check admin exists in database
2. Verify username and password are correct
3. Check if admin has `siteCode` field (should default to "gram-p")

---

## Summary

✅ **MongoDB connection fixed** - Now uses correct environment variable
✅ **Single database connection** - No multiple connections created
✅ **Backward compatible** - Existing admins and data continue to work
✅ **Multi-site support** - Ready for multiple panchayat sites
✅ **All routes documented** - Login, notices, and database logic identified

The backend is now properly configured to use a single MongoDB database (`panchayat_system`) with a single connection, and all existing data will continue to work without any migration.
