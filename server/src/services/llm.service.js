const { GoogleGenerativeAI } = require('@google/generative-ai');
const { OpenAI } = require('openai');
const config = require('../config');
const logger = require('../utils/logger');

class LLMService {
  constructor() {
    this.primaryProvider = config.llm.primaryProvider;
    this.gemini = null;
    this.huggingface = null;

    // Initialize Google Gemini
    try {
      if (config.llm.gemini.apiKey) {
        this.gemini = new GoogleGenerativeAI(config.llm.gemini.apiKey);
        logger.info('Google Gemini initialized');
      } else {
        logger.warn('GEMINI_API_KEY not configured');
      }
    } catch (error) {
      logger.error('Failed to initialize Gemini', { error: error.message });
    }

    // Initialize HuggingFace (OpenAI-compatible API)
    try {
      if (config.llm.huggingface.token) {
        this.huggingface = new OpenAI({
          apiKey: config.llm.huggingface.token,
          baseURL: config.llm.huggingface.baseUrl
        });
        logger.info('HuggingFace LLM initialized');
      } else {
        logger.warn('HF_TOKEN not configured');
      }
    } catch (error) {
      logger.error('Failed to initialize HuggingFace', { error: error.message });
    }

    if (!this.gemini && !this.huggingface) {
      logger.warn('No LLM providers configured - fact-checking will not work');
    }
  }

  /**
   * Generate text using the configured LLM provider
   * @param {string} prompt - The prompt to send to the LLM
   * @param {object} options - Additional options (temperature, maxTokens)
   * @returns {Promise<string>} - The generated text
   */
  async generateText(prompt, options = {}) {
    const temperature = options.temperature || config.llm.temperature;
    const maxTokens = options.maxTokens || config.llm.maxTokens;

    try {
      if (this.primaryProvider === 'gemini' && this.gemini) {
        return await this._generateWithGemini(prompt, temperature, maxTokens);
      } else if (this.primaryProvider === 'huggingface' && this.huggingface) {
        return await this._generateWithHuggingFace(prompt, temperature, maxTokens);
      } else {
        throw new Error('No LLM provider configured');
      }
    } catch (error) {
      logger.error('Primary LLM provider failed, trying fallback', { error: error.message });

      // Try fallback provider
      try {
        if (this.primaryProvider === 'gemini' && this.huggingface) {
          logger.info('Falling back to HuggingFace');
          return await this._generateWithHuggingFace(prompt, temperature, maxTokens);
        } else if (this.primaryProvider === 'huggingface' && this.gemini) {
          logger.info('Falling back to Gemini');
          return await this._generateWithGemini(prompt, temperature, maxTokens);
        } else {
          throw new Error('No fallback provider available');
        }
      } catch (fallbackError) {
        logger.error('Fallback LLM provider also failed', { error: fallbackError.message });
        throw new Error('All LLM providers failed');
      }
    }
  }

  /**
   * Generate text using Google Gemini
   * @private
   */
  async _generateWithGemini(prompt, temperature, maxTokens) {
    try {
      const model = this.gemini.getGenerativeModel({
        model: config.llm.gemini.model,
        generationConfig: {
          temperature,
          maxOutputTokens: maxTokens
        }
      });

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Check for empty response and trigger fallback
      if (!text || text.trim().length === 0) {
        throw new Error('Gemini returned empty response');
      }

      logger.debug('Gemini response generated', { length: text.length });
      return text;
    } catch (error) {
      logger.error('Gemini generation failed', { error: error.message });
      throw error;
    }
  }

  /**
   * Generate text using HuggingFace (OpenAI-compatible API)
   * @private
   */
  async _generateWithHuggingFace(prompt, temperature, maxTokens) {
    try {
      const response = await this.huggingface.chat.completions.create({
        model: config.llm.huggingface.model,
        messages: [
          { role: 'system', content: 'You are a helpful AI assistant.' },
          { role: 'user', content: prompt }
        ],
        temperature,
        max_tokens: maxTokens
      });

      const text = response.choices[0].message.content;

      if (!text || text.trim().length === 0) {
        throw new Error('HuggingFace returned empty response');
      }

      logger.debug('HuggingFace response generated', { length: text.length });
      return text;
    } catch (error) {
      logger.error('HuggingFace generation failed', { error: error.message });
      throw error;
    }
  }

  /**
   * Generate structured JSON response
   * @param {string} prompt - The prompt to send to the LLM
   * @param {object} options - Additional options
   * @returns {Promise<object>} - Parsed JSON response
   */
  async generateJSON(prompt, options = {}) {
    const text = await this.generateText(prompt, options);

    try {
      // Try multiple extraction methods
      let jsonText = text;

      // Method 1: Extract from markdown code blocks
      const codeBlockMatch = text.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
      if (codeBlockMatch) {
        jsonText = codeBlockMatch[1];
      } else {
        // Method 2: Find JSON object in text (greedy match to get the full object)
        const jsonMatch = text.match(/\{(?:[^{}]|(?:\{[^{}]*\}))*\}/s);
        if (jsonMatch) {
          jsonText = jsonMatch[0];
        } else {
          // Method 3: Try to find the last complete JSON object
          const lastBrace = text.lastIndexOf('}');
          if (lastBrace !== -1) {
            const firstBrace = text.indexOf('{');
            if (firstBrace !== -1 && firstBrace < lastBrace) {
              jsonText = text.substring(firstBrace, lastBrace + 1);
            }
          }
        }
      }

      // Clean up common issues
      jsonText = jsonText
        .replace(/,\s*}/g, '}') // Remove trailing commas
        .replace(/,\s*]/g, ']') // Remove trailing commas in arrays
        .replace(/\n/g, ' ') // Replace newlines with spaces
        .replace(/\s+/g, ' ') // Collapse multiple spaces
        .trim();

      logger.debug('Attempting to parse JSON', { jsonText: jsonText.substring(0, 200) });
      const parsed = JSON.parse(jsonText);
      logger.debug('Successfully parsed JSON response');
      return parsed;
    } catch (error) {
      logger.error('Failed to parse JSON response', {
        error: error.message,
        rawText: text.substring(0, 1000)
      });

      // Return a fallback response instead of throwing
      return {
        verdict: 'UNVERIFIED',
        confidence: 0.0,
        explanation: 'Unable to process the LLM response. Please try again.',
        evidenceSources: []
      };
    }
  }
}

// Export singleton instance
module.exports = new LLMService();
