import express from 'express';
import {
  getAllCombos,
  getComboById,
  updateCombo,addCombo,deleteCombo
} from '../controllers/combos.controller.js';

import adminAuth from '../middlewares/adminAuth.js';

const router = express.Router();

router.get('/', getAllCombos);
router.get('/:id', getComboById);

//  ADD THIS (PROTECTED)
router.post('/', adminAuth, addCombo);
router.put('/:id', adminAuth, updateCombo);
router.delete('/:id', adminAuth, deleteCombo);

export default router;
