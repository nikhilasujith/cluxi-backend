import express from 'express';
import adminAuth from '../middlewares/adminAuth.js';

const router = express.Router();

// Protected route
router.get('/dashboard', adminAuth, (req, res) => {
  res.json({
    message: 'Welcome Admin',
    admin: req.admin
  });
});

export default router;
