import express from 'express';
import {
  getTrends,
  getTrend,
  getEmergingThreats,
  createOrUpdateTrend,
  updateTrendFalseRate
} from '../controllers/trend.controller';
import { protect, authorize } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/', getTrends);
router.get('/emerging', getEmergingThreats);
router.get('/:id', getTrend);
router.post('/', protect, authorize('admin'), createOrUpdateTrend);
router.patch('/:id/false-rate', protect, authorize('admin'), updateTrendFalseRate);

export default router;
