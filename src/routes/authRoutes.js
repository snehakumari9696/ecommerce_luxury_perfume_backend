import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { getIsConnected } from '../config/db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'chanel_privilege_super_secret_key_2026';

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, message: 'Name and Email are required.' });
    }

    if (getIsConnected()) {
      let user = await User.findOne({ email });
      if (user) {
        return res.status(400).json({ success: false, message: 'User already exists.' });
      }

      const hashedPassword = await bcrypt.hash(password || 'chanel123', 10);
      user = await User.create({
        name,
        email,
        password: hashedPassword,
        vipStatus: 'Privilège Chanel Member',
        memberSince: new Date().getFullYear().toString(),
      });

      const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

      return res.json({
        success: true,
        message: 'Welcome to Privilège Chanel',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          vipStatus: user.vipStatus,
          memberSince: user.memberSince,
          savedAddress: user.savedAddress,
        },
        token,
      });
    }

    // In-memory fallback
    return res.json({
      success: true,
      message: 'Welcome to Privilège Chanel',
      user: {
        name,
        email,
        vipStatus: 'Privilège Chanel Member',
        memberSince: '2026',
        savedAddress: {
          street: '31 Rue Cambon',
          city: 'Paris',
          country: 'France',
          postalCode: '75001',
        },
      },
      token: 'mock-jwt-token-2026',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required.' });
    }

    if (getIsConnected()) {
      let user = await User.findOne({ email });
      if (!user) {
        // Auto-create for demo convenience if user doesn't exist yet
        const hashedPassword = await bcrypt.hash(password || 'chanel123', 10);
        user = await User.create({
          name: name || 'Privilège Client',
          email,
          password: hashedPassword,
          vipStatus: 'Privilège Chanel Member',
          memberSince: new Date().getFullYear().toString(),
        });
      }

      const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

      return res.json({
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          vipStatus: user.vipStatus,
          memberSince: user.memberSince,
          savedAddress: user.savedAddress,
        },
        token,
      });
    }

    return res.json({
      success: true,
      user: {
        name: name || 'Privilège Client',
        email,
        vipStatus: 'Privilège Chanel Member',
        memberSince: '2026',
        savedAddress: {
          street: '31 Rue Cambon',
          city: 'Paris',
          country: 'France',
          postalCode: '75001',
        },
      },
      token: 'mock-jwt-token-2026',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
