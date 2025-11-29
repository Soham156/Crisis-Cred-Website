import express from 'express';
import {
  getOverview,
  getCategoryBreakdown,
  getRegionalDistribution,
  getPlatformAnalysis,
  getTimeSeries
} from '../controllers/analytics.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/overview', protect, getOverview);
router.get('/categories', protect, getCategoryBreakdown);
router.get('/regions', protect, getRegionalDistribution);
router.get('/platforms', protect, getPlatformAnalysis);
router.get('/timeseries', protect, getTimeSeries);

export default router;
