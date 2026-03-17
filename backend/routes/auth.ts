// @ts-nocheck
const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

console.log('[AUTH-ROUTES] Loading auth routes...');

const isBcryptHash = (value = '') => typeof value === 'string' && value.startsWith('$2');
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const generateSuperAdminToken = (username) =>
  jwt.sign(
    {
      username,
      role: 'super-admin',
      isSuperAdmin: true,
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    // Special handling for superadmin
    if (username === 'superadmin') {
      console.log('[LOGIN] Superadmin detected, checking password...');
      const superUsername = process.env.SUPER_ADMIN_USERNAME || 'superadmin';
      const superPassword = process.env.SUPER_ADMIN_PASSWORD || 'admin123';
      console.log('[LOGIN] Expected password:', superPassword, 'Provided:', password);
      
      if (password === superPassword) {
        const jwt = require('jsonwebtoken');
        const superToken = jwt.sign(
          { username: superUsername, role: 'super-admin', isSuperAdmin: true },
          process.env.JWT_SECRET || 'your-secret-key',
          { expiresIn: '24h' }
        );
        return res.json({
          token: superToken,
          username: superUsername,
          role: 'super-admin',
          isSuperAdmin: true,
          availableSites: [
            { key: 'gram-p', name: 'Admin Panel (Gram)' },
            { key: 'panchayat', name: 'Panchayat Panel' },
          ],
        });
      }
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const normalizedUsername = String(username).trim();
    const admin = await Admin.findOne({ username: normalizedUsername });

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    let isValidPassword = false;

    if (isBcryptHash(admin.password)) {
      isValidPassword = await bcrypt.compare(password, admin.password);
    } else {
      // Backward compatibility for old plain-text passwords
      isValidPassword = admin.password === password;

      // Auto-migrate plain-text password to bcrypt hash after successful login
      if (isValidPassword) {
        admin.password = await bcrypt.hash(password, 10);
        await admin.save();
      }
    }

    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { adminId: admin._id, siteCode: admin.siteCode, username: admin.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    res.json({ token, siteCode: admin.siteCode, adminId: admin._id, username: admin.username });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { username, password, siteCode } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const normalizedUsername = String(username).trim();
    const existingAdmin = await Admin.findOne({ username: normalizedUsername });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = new Admin({
      username: normalizedUsername,
      password: hashedPassword,
      siteCode: siteCode || 'gram-p'
    });
    await admin.save();
    const token = jwt.sign(
      { adminId: admin._id, siteCode: admin.siteCode, username: admin.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    res.status(201).json({ message: 'Admin registered successfully', token, siteCode: admin.siteCode, adminId: admin._id, username: admin.username });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.get('/verify', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded?.isSuperAdmin) {
      return res.json({
        username: decoded.username,
        role: 'super-admin',
        isSuperAdmin: true,
      });
    }

    const admin = await Admin.findById(decoded.adminId).select('-password');
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    res.json({ adminId: admin._id, username: admin.username, siteCode: admin.siteCode });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(401).json({ message: 'Invalid token', error: error.message });
  }
});

router.post('/super-login', async (req, res) => {
  console.log('[SUPER-LOGIN] Route hit! Request body:', req.body);
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const superUsername = process.env.SUPER_ADMIN_USERNAME || 'superadmin';
    const superPassword = process.env.SUPER_ADMIN_PASSWORD || 'superadmin123';
    console.log('[SUPER-LOGIN] Checking credentials:', { provided: username, expected: superUsername });

    if (String(username).trim() !== superUsername || String(password) !== superPassword) {
      return res.status(401).json({ message: 'Invalid super admin credentials' });
    }

    const superToken = generateSuperAdminToken(superUsername);
    return res.json({
      token: superToken,
      username: superUsername,
      role: 'super-admin',
      availableSites: [
        { key: 'gram-p', name: 'Admin Panel (Gram)' },
        { key: 'panchayat', name: 'Panchayat Panel' },
      ],
    });
  } catch (error) {
    console.error('Super admin login error:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/super/switch-site', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const superToken = authHeader.split(' ')[1];
    const decoded = jwt.verify(superToken, JWT_SECRET);

    if (!decoded?.isSuperAdmin) {
      return res.status(403).json({ message: 'Only super admin can switch sites' });
    }

    const { siteCode } = req.body;
    if (!siteCode) {
      return res.status(400).json({ message: 'siteCode is required' });
    }

    const allowedSiteCodes = ['gram-p', 'panchayat'];
    if (!allowedSiteCodes.includes(siteCode)) {
      return res.status(400).json({ message: 'Invalid siteCode' });
    }

    const effectiveUsername = `superadmin-${siteCode}`;
    const adminToken = jwt.sign(
      {
        adminId: `super-admin-${siteCode}`,
        siteCode,
        username: effectiveUsername,
        delegatedBy: decoded.username,
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return res.json({
      token: adminToken,
      siteCode,
      username: effectiveUsername,
    });
  } catch (error) {
    console.error('Super admin site switch error:', error);
    return res.status(401).json({ message: 'Invalid token', error: error.message });
  }
});

module.exports = router;
