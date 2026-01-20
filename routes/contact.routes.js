import express from 'express';
import adminAuth from '../middlewares/adminAuth.js';
import {
  createContactMessage,
  getAllContactMessages,
  deleteContactMessage
} from '../controllers/contact.controller.js';

const router = express.Router();

// user
router.post('/', createContactMessage);

// admin
router.get('/', adminAuth, getAllContactMessages);
router.delete('/:id', adminAuth, deleteContactMessage);

export default router;
