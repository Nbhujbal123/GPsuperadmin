# Backend Analysis - Gram Panchayat System

## MongoDB Connection

### Current Configuration

- **File**: [`backend/server.js`](backend/server.js:15-20)
- **Connection String**: Uses `process.env.MONGODB_URI || "mongodb://localhost:27017/gram_admin_data"`
- **Issue**: The environment variable name in server.js is `MONGODB_URI` but in [`.env`](backend/.env:1) it's `MONGO_URI`

### Environment Variables ([`backend/.env`](backend/.env:1))

```
MONGO_URI=mongodb://127.0.0.1:27017/panchayat_system
JWT_SECRET=supersecretkey
PORT=54112
```

### Required Fix

Update [`server.js`](backend/server.js:16) to use `process.env.MONGO_URI` instead of `process.env.MONGODB_URI`

---

## Database Models (Database Logic)

All models are located in [`backend/models/`](backend/models/) directory:

### Core Models

1. **[`Admin.js`](backend/models/Admin.js:1)** - Admin user authentication
   - Fields: `username`, `password`, `siteCode` (required)
   - Used for login authentication

2. **[`Notice.js`](backend/models/Notice.js:1)** - Public notices
   - Fields: `title`, `description`, `date`, `pdf`, `siteCode` (required)
   - Supports PDF attachments

3. **[`Contact.js`](backend/models/Contact.js:1)** - Contact page information
   - Fields: Hero section, form info, contact details, office hours, `siteCode`

4. **[`Message.js`](backend/models/Message.js:1)** - Contact form submissions
   - Stores messages from public contact form

5. **[`Gallery.js`](backend/models/Gallery.js:1)** - Photo gallery
   - Fields: Image URLs, descriptions, `siteCode`

6. **[`Schemes.js`](backend/models/Schemes.js:1)** - Government schemes
   - Complex structure with projects, schemes list, progress photos

7. **[`VisionMission.js`](backend/models/VisionMission.js:1)** - Vision & Mission data
   - Note: This route uses raw MongoDB collection instead of Mongoose model

### Additional Models

- [`AdminContactMessage.js`](backend/models/AdminContactMessage.js:1) - Admin contact messages
- [`AdminGallery.js`](backend/models/AdminGallery.js:1) - Admin gallery
- [`AdminNotice.js`](backend/models/AdminNotice.js:1) - Admin notices
- [`AdminScheme.js`](backend/models/AdminScheme.js:1) - Admin schemes
- [`AdminStructure.js`](backend/models/AdminStructure.js:1) - Admin structure
- [`Infrastructure.js`](backend/models/Infrastructure.js:1) - Infrastructure data
- [`Media.js`](backend/models/Media.js:1) - Media files
- [`Meeting.js`](backend/models/Meeting.js:1) - Meeting records
- [`OfficeBearers.js`](backend/models/OfficeBearers.js:1) - Office bearers
- [`Services.js`](backend/models/Services.js:1) - Services data
- [`VillageStats.js`](backend/models/VillageStats.js:1) - Village statistics
- [`WardMembers.js`](backend/models/WardMembers.js:1) - Ward members

---

## Login Logic (Authentication)

### Location

**File**: [`backend/routes/auth.js`](backend/routes/auth.js:1)

### Login Endpoint

- **Route**: `POST /api/auth/login`
- **Lines**: 6-24

### How It Works

1. Receives `username` and `password` from request body
2. Finds admin in database using [`Admin.findOne({ username, password })`](backend/routes/auth.js:9)
3. If admin not found, returns 401 error
4. If found, generates JWT token with:
   - `adminId`: Admin's MongoDB \_id
   - `siteCode`: Admin's site code (for multi-site support)
5. Token expires in 1 day
6. Returns `{ token }` to client

### JWT Secret

- Uses `process.env.JWT_SECRET` from [`.env`](backend/.env:2)
- Current value: `supersecretkey`

### Token Verification Middleware

- **Function**: `verifyToken` in [`auth.js`](backend/routes/auth.js:1)
- Used by protected routes to authenticate requests
- Extracts token from `Authorization` header
- Decodes token and attaches `req.user` with `adminId` and `siteCode`

---

## Notices Logic

### Location

**File**: [`backend/routes/notices.js`](backend/routes/notices.js:1)

### Endpoints

#### 1. Get All Notices (Public)

- **Route**: `GET /api/notices`
- **Lines**: 7-17
- **Authentication**: Not required (public)
- **Query Parameter**: `siteCode` (optional, defaults to "gram-p")
- **Returns**: Array of notices sorted by date (newest first)

#### 2. Create Notice (Protected)

- **Route**: `POST /api/notices`
- **Lines**: 20-31
- **Authentication**: Required (uses `verifyToken`)
- **Body**: Notice data (title, description, date, pdf)
- **Auto-adds**: `siteCode` from authenticated user
- **Returns**: Created notice object

#### 3. Update Notice (Protected)

- **Route**: `PUT /api/notices/:id`
- **Lines**: 34-46
- **Authentication**: Required
- **Security**: Only updates notices matching user's `siteCode`
- **Returns**: Updated notice object

#### 4. Delete Notice (Protected)

- **Route**: `DELETE /api/notices/:id`
- **Lines**: 49-60
- **Authentication**: Required
- **Security**: Only deletes notices matching user's `siteCode`
- **Returns**: Success message

---

## Database Logic Patterns

### Multi-Site Support

All models include `siteCode` field to support multiple panchayat sites:

- Default site code: `"gram-p"`
- Admin users have a `siteCode` assigned
- All CRUD operations filter by `siteCode`

### Public vs Protected Routes

- **Public routes**: Accessible without authentication (e.g., GET notices, gallery)
- **Protected routes**: Require JWT token (e.g., POST, PUT, DELETE operations)

### Default Data Creation

Several routes create default data if none exists:

- [`contact.js`](backend/routes/contact.js:12-33) - Creates default contact info
- [`schemes.js`](backend/routes/schemes.js:27-198) - Creates default schemes data
- [`visionMission.js`](backend/routes/visionMission.js:15-41) - Creates default vision/mission

### File Uploads

- Uses `multer` middleware for file uploads
- Uploads stored in [`backend/uploads/`](backend/uploads/) directory
- Served statically via `/uploads` route in [`server.js`](backend/server.js:12)

---

## API Routes Summary

### Authentication Routes

- `POST /api/auth/login` - Admin login

### Public Routes (No Authentication)

- `GET /api/notices` - Get notices
- `GET /api/gallery` - Get gallery
- `GET /api/schemes` - Get schemes
- `POST /api/contact/message` - Submit contact form message

### Protected Routes (Require Authentication)

All routes under `/api/admin/*` and most POST/PUT/DELETE operations require JWT token.

---

## Key Files Reference

| File                                                       | Purpose                                               |
| ---------------------------------------------------------- | ----------------------------------------------------- |
| [`backend/server.js`](backend/server.js:1)                 | Main server, MongoDB connection, route registration   |
| [`backend/.env`](backend/.env:1)                           | Environment variables (MongoDB URI, JWT secret, port) |
| [`backend/routes/auth.js`](backend/routes/auth.js:1)       | Login logic, JWT generation, token verification       |
| [`backend/routes/notices.js`](backend/routes/notices.js:1) | Notices CRUD operations                               |
| [`backend/models/Admin.js`](backend/models/Admin.js:1)     | Admin user model                                      |
| [`backend/models/Notice.js`](backend/models/Notice.js:1)   | Notice model                                          |
| [`backend/models/Contact.js`](backend/models/Contact.js:1) | Contact info model                                    |

---

## Issues Found

1. **Environment Variable Mismatch**:
   - [`server.js`](backend/server.js:16) uses `process.env.MONGODB_URI`
   - [`.env`](backend/.env:1) defines `MONGO_URI`
   - **Fix**: Update server.js to use `process.env.MONGO_URI`

2. **VisionMission Route**:
   - Uses raw MongoDB collection instead of Mongoose model
   - Should be consistent with other routes

---

## Database Connection Status

✅ **Single Connection**: Only one MongoDB connection in [`server.js`](backend/server.js:15-20)
✅ **Connection Reuse**: All routes use the same mongoose connection
✅ **No Multiple Connections**: No additional connections created in routes

---

## Next Steps

1. Fix environment variable name in [`server.js`](backend/server.js:16)
2. Ensure MongoDB is running on `mongodb://127.0.0.1:27017/panchayat_system`
3. Test all API endpoints
4. Verify multi-site functionality with different `siteCode` values
