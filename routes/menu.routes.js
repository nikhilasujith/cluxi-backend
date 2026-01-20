import express from 'express';
import {
  getAllMenu,
  getMenuCategories,
  getMenuById,
  addMenu,
  updateMenu,
  deleteMenu
} from '../controllers/menu.controller.js';

import adminAuth from '../middlewares/adminAuth.js';

const router = express.Router();

// PUBLIC ROUTES
router.get('/', getAllMenu);
router.get('/categories', getMenuCategories);
router.get('/:id', getMenuById);

// ADMIN PROTECTED ROUTES
router.post('/', adminAuth, addMenu);
router.put('/:id', adminAuth, updateMenu);
router.delete('/:id', adminAuth, deleteMenu);

export default router;
