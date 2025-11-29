import express from 'express';
import {
  createClaim,
  getClaims,
  getClaim,
  deleteClaim,
  batchCreateClaims
} from '../controllers/claim.controller';
import { protect } from '../middleware/auth.middleware';
import { body } from 'express-validator';

const router = express.Router();

const claimValidation = [
  body('claimText')
    .trim()
    .notEmpty()
    .withMessage('Claim text is required')
    .isLength({ max: 5000 })
    .withMessage('Claim text cannot exceed 5000 characters')
];

router.route('/').get(protect, getClaims).post(protect, claimValidation, createClaim);

router.post('/batch', protect, batchCreateClaims);

router.route('/:id').get(protect, getClaim).delete(protect, deleteClaim);

export default router;
