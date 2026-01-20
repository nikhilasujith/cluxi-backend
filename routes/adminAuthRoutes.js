import express from 'express';
import bcrypt from 'bcrypt';
import { query } from '../config/db.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

/**
 * POST /api/admin/login
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    // 1️⃣ Check admin exists
    const rows = await query(
      'SELECT * FROM admin WHERE username = ? LIMIT 1',
      [username]
    );

    if (!rows.length) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const admin = rows[0];

    // 2️⃣ Compare password
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 3️⃣ Generate JWT token ✅
    const token = jwt.sign(
      {
        id: admin.id,
        username: admin.username,
        role: 'admin'
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // 4️⃣ Send token
    return res.json({
      success: true,
      message: 'Login successful',
      token
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

export default router;
