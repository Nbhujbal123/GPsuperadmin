import express, { Application, Request, Response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/panchayat_system')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));

// Routes
const authRouter = require('./routes/auth');
console.log('Auth routes loaded:', authRouter.stack ? authRouter.stack.map((l: any) => l.route?.path).filter(Boolean) : 'No routes');

// Debug middleware to log all requests to /api/auth
app.use('/api/auth', (req: any, res: any, next: any) => {
  console.log(`[AUTH DEBUG] ${req.method} ${req.path} - Base URL: ${req.baseUrl}, Original URL: ${req.originalUrl}`);
  next();
});

// Direct super-login endpoint for testing
app.post('/api/auth/super-login', (req: any, res: any) => {
  console.log('[DIRECT SUPER-LOGIN] Hit! Body:', req.body);
  const { username, password } = req.body;
  const superUsername = process.env.SUPER_ADMIN_USERNAME || 'superadmin';
  const superPassword = process.env.SUPER_ADMIN_PASSWORD || 'admin123';
  
  if (username === superUsername && password === superPassword) {
    const jwt = require('jsonwebtoken');
    const token = jwt.sign(
      { username, role: 'super-admin', isSuperAdmin: true },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );
    res.json({ token, username, role: 'super-admin', availableSites: [{ key: 'gram-p', name: 'Admin Panel' }, { key: 'panchayat', name: 'Panchayat Panel' }] });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.use('/api/auth', authRouter);

// Catch-all for /api/auth that wasn't matched
app.use('/api/auth', (req: any, res: any) => {
  console.log(`[AUTH CATCHALL] Unmatched: ${req.method} ${req.path}`);
  res.status(404).json({ error: 'Route not found', path: req.path, method: req.method });
});
app.use('/api/notices', require('./routes/notices'));
app.use('/api/meetings', require('./routes/meetings'));
app.use('/api/media', require('./routes/media'));
app.use('/api/services', require('./routes/services'));
app.use('/api/vision-mission', require('./routes/visionMission'));
app.use('/api/village-stats', require('./routes/villageStats'));
app.use('/api/office-bearers', require('./routes/officeBearers'));
app.use('/api/ward-members', require('./routes/wardMembers'));
app.use('/api/infrastructure', require('./routes/infrastructure'));
app.use('/api/schemes', require('./routes/schemes'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/contact', require('./routes/contact'));

// Admin routes
app.use('/api/admin/dashboard', require('./routes/adminDashboard'));
app.use('/api/admin/schemes', require('./routes/adminSchemes'));
app.use('/api/admin/notices', require('./routes/adminNotices'));
app.use('/api/admin/gallery', require('./routes/adminGallery'));
app.use('/api/admin/contact-messages', require('./routes/adminContactMessages'));
app.use('/api/admin/structure', require('./routes/adminStructure'));

const PORT = process.env.PORT || 54112;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
