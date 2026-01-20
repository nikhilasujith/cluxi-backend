import express from 'express';
import multer from 'multer';
import adminAuth from '../middlewares/adminAuth.js';
import {
  getAllOffers,
  getLatestOffers,
  addOffer,
  updateOffer,
  deleteOffer,
  getOfferById
} from '../controllers/offers.controller.js';
import path from 'path';


const router = express.Router();

// multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/offers'); // ✅ FIX
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });


// routes
router.get('/', getAllOffers);
router.get('/latest', getLatestOffers);
router.get('/:id', getOfferById);

router.post('/', adminAuth, upload.single('image'), addOffer);
router.put('/:id', adminAuth, upload.single('image'), updateOffer);
router.delete('/:id', adminAuth, deleteOffer);

export default router;
