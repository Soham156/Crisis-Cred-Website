const llmService = require('./llm.service');
const config = require('../config');
const logger = require('../utils/logger');

const CLAIM_EXTRACTION_PROMPT = `You are a claim extraction expert. Your task is to identify verifiable factual claims from user messages.

Extract ONLY claims that are:
1. Factual statements (not opinions or questions)
2. Verifiable (can be checked against reliable sources)
3. Specific (not vague or general statements)

Return a JSON array of claims in this format:
[
  {
    "text": "The exact claim text",
    "category": "health|politics|science|general"
  }
]

If no verifiable claims are found, return an empty array: []`;

class ClaimExtractionService {
    /**
     * Extract verifiable claims from text
     */
    async extractClaims(text) {
        try {
            logger.info('Extracting claims from text', { textLength: text.length });

            const prompt = `${CLAIM_EXTRACTION_PROMPT}\n\nExtract all verifiable factual claims from the following message:\n\n"${text}"`;

            const claims = await llmService.generateJSON(prompt, {
                temperature: 0.3,
                maxTokens: 800,
            });

            // Ensure claims is an array
            const claimsArray = Array.isArray(claims) ? claims : [];

            // Limit number of claims
            const maxClaims = config.app.maxClaimsPerMessage;
            const limitedClaims = claimsArray.slice(0, maxClaims);

            logger.info(`Extracted ${claimsArray.length} claims, processing ${limitedClaims.length}`, {
                claims: limitedClaims.map(c => c.text),
            });

            return limitedClaims;
        } catch (error) {
            logger.error('Claim extraction error:', error);
            // Return empty array on error instead of throwing
            return [];
        }
    }
}

module.exports = new ClaimExtractionService();
