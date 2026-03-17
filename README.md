# Gram Panchayat Tandgaon - Setup Instructions

## Project Structure

This project consists of three main parts:
1. **Frontend** (`Gram-Panchaat_3rd _Final/`) - React application for the public website
2. **Admin Panel** (`admin-panel/`) - React application for admin management
3. **Backend** (`backend/`) - Node.js/Express API server

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)
- npm or yarn

## Installation

### 1. Install Frontend Dependencies

```bash
cd "Gram-Panchaat_3rd _Final"
npm install
```

### 2. Install Admin Panel Dependencies

```bash
cd ../admin-panel
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../backend
npm install
```

## Running the Application

### IMPORTANT: You must run BOTH the backend and frontend servers for the application to work!

### Step 1: Start the Backend Server

The backend server runs on port **54112** and is required for the frontend to function properly.

Open a terminal and run:

```bash
cd backend
npm start
```

You should see:
```
MongoDB connected
Server running on port 54112
```

**Keep this terminal open!** The backend server must remain running.

### Step 2: Start the Frontend Server

Open a NEW terminal (keep the backend terminal open) and run:

```bash
cd "Gram-Panchaat_3rd _Final"
npm run dev
```

The frontend will start on **http://localhost:3000**

### Step 3: Access the Application

Open your browser and navigate to:
- **Public Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/login

## Troubleshooting

### "This page isn't working" or blank page

**Problem**: The frontend is running but the backend is not started.

**Solution**: Make sure you started the backend server first:
```bash
cd backend
npm start
```

Then start the frontend in a separate terminal:
```bash
cd "Gram-Panchaat_3rd _Final"
npm run dev
```

### Port already in use

If you see an error about port 3000 or 54112 being in use:

1. **For port 3000 (frontend)**: The React dev server will automatically try the next available port (3001, 3002, etc.)
2. **For port 54112 (backend)**: You can change the port by setting the PORT environment variable:
   ```bash
   set PORT=54113
   npm start
   ```
   Then update the proxy in `Gram-Panchaat_3rd _Final/package.json` to match the new port.

### MongoDB connection error

If you see "MongoDB connection failed":

1. Make sure MongoDB is running locally on port 27017, OR
2. Create a `.env` file in the `backend` directory with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/gram_admin_data
   ```

### API calls failing in browser console

If you see network errors in the browser console:

1. Verify the backend server is running on port 54112
2. Check that the proxy setting in `Gram-Panchaat_3rd _Final/package.json` is correct:
   ```json
   "proxy": "http://localhost:54112"
   ```

## Running Both Servers Simultaneously (Optional)

If you want to run both servers with a single command, you can use `concurrently`:

1. Install concurrently in the root directory:
   ```bash
   npm install -g concurrently
   ```

2. Create a script to run both:
   ```bash
   concurrently "cd backend && npm start" "cd Gram-Panchaat_3rd _Final && npm run dev"
   ```

## Development Tips

- The frontend hot-reloads automatically when you make changes
- The backend needs to be restarted manually after changes (use `nodemon` for auto-restart)
- Check the browser console (F12) for frontend errors
- Check the backend terminal for API errors

## Default Admin Credentials

If you need to create an admin user, run:
```bash
cd backend
node createAdmin.js
```

## File Structure

```
GRAM-PANCHAYAT-NANDINI-NEW-New/
├── Gram-Panchaat_3rd _Final/     # Frontend React App
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── pages/              # Page components
│   │   ├── styles/             # CSS files
│   │   └── i18n/               # Internationalization
│   └── package.json
├── admin-panel/                 # Admin Panel React App
│   ├── src/
│   │   └── components/         # Admin components
│   └── package.json
└── backend/                     # Backend API Server
    ├── models/                 # Mongoose models
    ├── routes/                 # API routes
    ├── uploads/                # Uploaded files
    └── server.js               # Main server file
```

## Support

If you encounter any issues:
1. Check that both servers are running
2. Check the browser console for errors
3. Check the backend terminal for errors
4. Verify MongoDB is running
