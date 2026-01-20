import express from 'express';
import multer from 'multer';
import adminAuth from '../middlewares/adminAuth.js';
import path from 'path';
import {
  getAllBlogs,
  getBlogById,
  getLatestBlogs,
  addBlog,
  updateBlog,
  deleteBlog
} from '../controllers/blog.controller.js';

const router = express.Router();

/* ================= MULTER CONFIG ================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/blogs'); // ✅ correct
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName); // ✅ FIXED
  }
});

const upload = multer({ storage });

/* ================= ROUTES ================= */

// public
router.get('/', getAllBlogs);
router.get('/latest', getLatestBlogs);
router.get('/:id', getBlogById);

// admin protected
router.post('/', adminAuth, upload.single('image'), addBlog);
router.put('/:id', adminAuth, upload.single('image'), updateBlog);
router.delete('/:id', adminAuth, deleteBlog);

export default router;
