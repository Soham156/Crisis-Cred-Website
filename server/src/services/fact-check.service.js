const llmService = require('./llm.service');
const config = require('../config');
const logger = require('../utils/logger');

const FACT_CHECK_PROMPT = `You are a fact-checking expert with access to up-to-date information. Analyze the claim and determine its veracity.

Based on your knowledge, classify the claim as:
- TRUE: Claim is accurate and supported by evidence
- FALSE: Claim is inaccurate or contradicted by evidence
- MISLEADING: Claim contains some truth but is presented in a misleading way
- UNVERIFIED: Insufficient evidence to determine accuracy

CRITICAL: You MUST respond with ONLY valid JSON. No additional text before or after the JSON object.

Provide your response in this EXACT JSON format:
{
  "verdict": "TRUE",
  "confidence": 0.85,
  "explanation": "Brief explanation of the verdict with specific details",
  "evidenceSources": [
    {
      "source": "Source name (e.g., WHO, Reuters, BBC)",
      "title": "Article or page title",
      "url": "https://example.com/article",
      "date": "2025-11-29"
    }
  ]
}

Rules:
1. Return ONLY the JSON object, nothing else
2. Use double quotes for all strings
3. Confidence must be between 0.0 and 1.0
4. Include at least one evidence source if possible
5. Dates must be in YYYY-MM-DD format`;

class FactCheckService {
  /**
   * Fact-check a claim using LLM analysis
   */
  async checkClaim(claim) {
    try {
      logger.info('Fact-checking claim', { claim: claim.text });

      // Generate fact-check verdict using LLM
      const prompt = `${FACT_CHECK_PROMPT}\n\nClaim: "${claim.text}"\n\nProvide your fact-check analysis with real, verifiable sources:`;

      const response = await llmService.generateJSON(prompt, {
        temperature: 0.2,
        maxTokens: 800
      });

      // Add metadata
      response.claim = claim.text;
      response.category = claim.category || 'general';

      // Ensure evidenceSources exists
      if (!response.evidenceSources) {
        response.evidenceSources = [];
      }

      logger.info('Fact-check completed', {
        claim: claim.text,
        verdict: response.verdict,
        confidence: response.confidence,
        sourcesFound: response.evidenceSources.length
      });

      return response;
    } catch (error) {
      logger.error('Fact-check error:', error);
      return this.createErrorResponse(claim, error);
    }
  }

  /**
   * Create error response
   */
  createErrorResponse(claim, error) {
    return {
      claim: claim.text,
      category: claim.category || 'general',
      verdict: 'ERROR',
      confidence: 0.0,
      explanation: `Unable to fact-check this claim due to an error: ${error.message}`,
      evidenceSources: []
    };
  }

  /**
   * Format fact-check result as evidence card (for messaging apps)
   */
  formatEvidenceCard(result) {
    const verdictEmoji = {
      TRUE: '✅',
      FALSE: '❌',
      MISLEADING: '⚠️',
      UNVERIFIED: '❓',
      ERROR: '⚠️'
    };

    let card = `${verdictEmoji[result.verdict]} *${result.verdict}*\n\n`;
    card += `*Claim:* ${result.claim}\n\n`;
    card += `*Analysis:* ${result.explanation}\n\n`;
    card += `*Confidence:* ${(result.confidence * 100).toFixed(0)}%\n`;

    if (result.evidenceSources && result.evidenceSources.length > 0) {
      card += `\n*Sources:*\n`;
      result.evidenceSources.slice(0, 3).forEach((source, i) => {
        card += `${i + 1}. ${source.source} - ${source.title}\n`;
        if (source.url) {
          card += `   ${source.url}\n`;
        }
      });
    }

    return card;
  }
}

module.exports = new FactCheckService();
