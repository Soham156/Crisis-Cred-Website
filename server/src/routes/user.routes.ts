import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  changePassword,
  deleteAccount
} from '../controllers/user.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);

router.put('/change-password', protect, changePassword);
router.delete('/account', protect, deleteAccount);

export default router;
