const express = require('express');
const router = express.Router();
const factCheckController = require('../controllers/factcheck.controller');

// POST /api/factcheck/claim - Check a single claim
router.post('/claim', (req, res) => factCheckController.checkClaim(req, res));

// POST /api/factcheck/text - Extract and check claims from text
router.post('/text', (req, res) => factCheckController.checkText(req, res));

// GET /api/factcheck/health - Health check
router.get('/health', (req, res) => factCheckController.healthCheck(req, res));

module.exports = router;
