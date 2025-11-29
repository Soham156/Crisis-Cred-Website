const claimExtractionService = require('../services/claim-extraction.service');
const factCheckService = require('../services/fact-check.service');
const logger = require('../utils/logger');

class FactCheckController {
  /**
   * Check a single claim
   */
  async checkClaim(req, res) {
    try {
      const { claim, category } = req.body;

      if (!claim) {
        return res.status(400).json({ error: 'Claim is required' });
      }

      logger.info('Claim check requested', { claim });

      // Create claim object and check it
      const claimObj = { text: claim, category: category || 'general' };
      const result = await factCheckService.checkClaim(claimObj);

      res.json(result);
    } catch (error) {
      logger.error('Claim check error:', error);
      res.status(500).json({ error: 'Failed to check claim' });
    }
  }

  /**
   * Extract and check multiple claims from text
   */
  async checkText(req, res) {
    try {
      const { text } = req.body;

      if (!text) {
        return res.status(400).json({ error: 'Text is required' });
      }

      logger.info('Text fact-check requested', { textLength: text.length });

      // Extract claims from text
      const claims = await claimExtractionService.extractClaims(text);

      if (claims.length === 0) {
        return res.json({
          message: 'No verifiable claims found in the text',
          results: []
        });
      }

      // Fact-check each claim
      const results = [];
      for (const claim of claims) {
        const result = await factCheckService.checkClaim(claim);
        results.push(result);
      }

      res.json({
        message: `Found and checked ${results.length} claims`,
        results
      });
    } catch (error) {
      logger.error('Text fact-check error:', error);
      res.status(500).json({ error: 'Failed to check text' });
    }
  }

  /**
   * Health check endpoint
   */
  async healthCheck(req, res) {
    try {
      res.json({
        status: 'ok',
        service: 'Fact-Check API',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      logger.error('Health check error:', error);
      res.status(500).json({ error: 'Health check failed' });
    }
  }
}

module.exports = new FactCheckController();
