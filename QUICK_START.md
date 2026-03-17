# Quick Start Guide - Gram Panchayat Website

## 🚀 Fastest Way to Start (Windows)

Double-click `start-servers.bat` file to start both servers automatically!

## 📋 Manual Start Instructions

### Step 1: Start Backend (REQUIRED!)

Open Terminal 1 and run:

```bash
cd backend
npm start
```

Wait for: `Server running on port 54112`

### Step 2: Start Frontend

Open Terminal 2 and run:

```bash
cd "Gram-Panchaat_3rd _Final"
npm run dev
```

### Step 3: Open Browser

Go to: **http://localhost:3000**

## ⚠️ Common Issues & Solutions

### Issue: "This page isn't working"

**Cause**: Backend server is not running
**Fix**: Start backend first (see Step 1 above)

### Issue: Blank white page

**Cause**: Backend not running or MongoDB connection failed
**Fix**:

1. Check backend terminal for errors
2. Make sure MongoDB is running
3. Verify backend shows "Server running on port 54112"

### Issue: API errors in browser console

**Cause**: Frontend can't reach backend
**Fix**:

1. Backend must be running on port 54112
2. Check that proxy in `Gram-Panchaat_3rd _Final/package.json` is set to `http://localhost:54112`

### Issue: Port 3000 already in use

**Fix**: React will automatically use next available port (3001, 3002, etc.)
Check the terminal to see which port it's actually using

## 📁 What Each Server Does

| Server   | Port  | Purpose                                       |
| -------- | ----- | --------------------------------------------- |
| Backend  | 54112 | API server, database operations, file uploads |
| Frontend | 3000  | React website, user interface                 |

## 🔍 How to Verify Everything is Working

1. **Backend Check**: Open http://localhost:54112/api/notices in browser
   - Should return JSON data (even if empty array)

2. **Frontend Check**: Open http://localhost:3000
   - Should see the Gram Panchayat website

3. **Browser Console**: Press F12, check for errors
   - No red errors = Good!

## 💡 Tips

- Keep both terminal windows open while developing
- Backend changes require restart (Ctrl+C, then `npm start` again)
- Frontend changes auto-reload in browser
- Check both terminals for error messages

## 🆘 Still Having Problems?

1. Make sure MongoDB is installed and running
2. Check that all dependencies are installed (`npm install` in each folder)
3. Try clearing browser cache (Ctrl+Shift+Delete)
4. Check firewall/antivirus isn't blocking ports 3000 and 54112

## 📞 Need More Help?

See full documentation in `README.md`
