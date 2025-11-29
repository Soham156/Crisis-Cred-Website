import express from 'express';
import {
  generateReport,
  getReports,
  getReport,
  deleteReport
} from '../controllers/report.controller';
import { protect } from '../middleware/auth.middleware';

const router = express.Router();

router.route('/').get(protect, getReports).post(protect, generateReport);

router.route('/:id').get(protect, getReport).delete(protect, deleteReport);

export default router;
