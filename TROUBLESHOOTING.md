# Troubleshooting Guide - "This page isn't working" Error

## Problem

When you run `npm run dev` and open `http://localhost:3000`, you see "This page isn't working" or a blank white page.

## Root Cause

The frontend React app is running, but the **backend server is not started**. The frontend depends on the backend for:

- Vision & Mission data
- Notices
- Contact information
- Gallery images
- And other dynamic content

## Solution - Step by Step

### Step 1: Verify Backend is NOT Running

Open a new terminal and check if port 54112 is in use:

```bash
netstat -ano | findstr :54112
```

If you see nothing, the backend is not running.

### Step 2: Start the Backend Server

**Option A: Using the batch script (Easiest)**

```bash
start-servers.bat
```

**Option B: Manual start**
Open Terminal 1:

```bash
cd backend
npm start
```

You should see:

```
MongoDB connected
Server running on port 54112
```

### Step 3: Start the Frontend (if not already running)

Open Terminal 2 (keep Terminal 1 open):

```bash
cd "Gram-Panchaat_3rd _Final"
npm run dev
```

### Step 4: Verify Both Servers are Running

**Check Backend:**

- Terminal 1 should show: `Server running on port 54112`
- Open http://localhost:54112/api/notices in browser
- Should see JSON data (even if empty: `[]`)

**Check Frontend:**

- Terminal 2 should show: `Compiled successfully!`
- Open http://localhost:3000 in browser
- Should see the Gram Panchayat website

### Step 5: Refresh the Browser

If the browser was already open:

1. Press Ctrl+F5 to hard refresh
2. Or clear browser cache and reload

## Common Error Messages and Solutions

### Error: "MongoDB connection failed"

**Cause**: MongoDB is not running

**Solution**:

1. Start MongoDB service:

   ```bash
   # Windows
   net start MongoDB

   # Or if using MongoDB Atlas, check your internet connection
   ```

2. Or update `backend/.env` with your MongoDB connection string

### Error: "EADDRINUSE: address already in use :::54112"

**Cause**: Port 54112 is already in use

**Solution**:

1. Find and kill the process:

   ```bash
   netstat -ano | findstr :54112
   taskkill /PID <PID> /F
   ```

2. Or change the port in `backend/.env`:
   ```
   PORT=54113
   ```
   Then update proxy in `Gram-Panchaat_3rd _Final/package.json`:
   ```json
   "proxy": "http://localhost:54113"
   ```

### Error: "Failed to fetch" in browser console

**Cause**: Frontend can't reach backend

**Solution**:

1. Verify backend is running on port 54112
2. Check proxy setting in `Gram-Panchaat_3rd _Final/package.json`:
   ```json
   "proxy": "http://localhost:54112"
   ```
3. Check firewall/antivirus isn't blocking the connection

### Error: "Cannot GET /api/..."

**Cause**: Backend route doesn't exist or is misconfigured

**Solution**:

1. Check `backend/server.js` for route definitions
2. Verify route files exist in `backend/routes/` directory
3. Check backend terminal for specific error messages

## How to Prevent This Issue

### Always Start Backend First!

The correct order is:

1. Start backend (`cd backend && npm start`)
2. Start frontend (`cd "Gram-Panchaat_3rd _Final" && npm run dev`)

### Use the Start Script

Double-click `start-servers.bat` to start both servers automatically in the correct order.

### Keep Both Terminals Open

Don't close the terminal windows while developing. Both servers need to stay running.

## Verification Checklist

Before reporting an issue, verify:

- [ ] Backend terminal shows "Server running on port 54112"
- [ ] Backend terminal shows "MongoDB connected"
- [ ] Frontend terminal shows "Compiled successfully!"
- [ ] Can access http://localhost:54112/api/notices (shows JSON)
- [ ] Can access http://localhost:3000 (shows website)
- [ ] Browser console (F12) shows no red errors
- [ ] Both terminal windows are still open

## Still Not Working?

1. **Check MongoDB**: Make sure MongoDB service is running

   ```bash
   # Windows
   sc query MongoDB
   ```

2. **Check Dependencies**: Ensure all node_modules are installed

   ```bash
   cd backend && npm install
   cd ../Gram-Panchaat_3rd\ _Final && npm install
   ```

3. **Check Port Availability**: Verify ports 3000 and 54112 are not blocked

   ```bash
   netstat -ano | findstr :3000
   netstat -ano | findstr :54112
   ```

4. **Clear Browser Cache**: Sometimes cached data causes issues
   - Press Ctrl+Shift+Delete
   - Clear cached images and files
   - Reload the page

5. **Try Different Browser**: Sometimes browser extensions interfere
   - Try Chrome, Firefox, or Edge

6. **Check for Typos**: Verify you're in the correct directory
   - Backend: `backend/`
   - Frontend: `Gram-Panchaat_3rd _Final/`

## Need More Help?

- See `README.md` for full documentation
- See `QUICK_START.md` for quick reference
- Check browser console (F12) for specific error messages
- Check both terminal windows for error messages
