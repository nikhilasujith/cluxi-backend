import express from 'express';
import multer from 'multer';
import adminAuth from '../middlewares/adminAuth.js';

import {
  getGalleryItems,
  getGalleryById,
  addGallery,
  updateGallery,
  deleteGallery
} from '../controllers/gallery.controller.js';
import path from 'path';
const router = express.Router();

/* ================= MULTER CONFIG ================= */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/gallery'); // ✅ REQUIRED
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});


const upload = multer({ storage });

/* ================= ROUTES ================= */

// public
router.get('/', getGalleryItems);
router.get('/:id', getGalleryById);

// admin protected
router.post('/', adminAuth, upload.single('image'), addGallery);
router.put('/:id', adminAuth, upload.single('image'), updateGallery);
router.delete('/:id', adminAuth, deleteGallery);

export default router;
