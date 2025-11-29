import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export interface ClaimCheckRequest {
    claim: string;
    category?: string;
}

export interface ClaimCheckResponse {
    claim: string;
    category: string;
    verdict: 'TRUE' | 'FALSE' | 'MISLEADING' | 'UNVERIFIED' | 'ERROR';
    confidence: number;
    explanation: string;
    evidenceSources: Array<{
        source: string;
        title: string;
        url: string;
        date: string;
    }>;
}

export interface HealthResponse {
    status: string;
    service: string;
    timestamp: string;
}

class FactCheckApi {
    /**
     * Check a single claim
     */
    async checkClaim(claim: string, category?: string): Promise<ClaimCheckResponse> {
        try {
            const response = await axios.post(`${API_URL}/factcheck/claim`, {
                claim,
                category,
            });
            return response.data;
        } catch (error) {
            console.error('Error checking claim:', error);
            throw error;
        }
    }

    /**
     * Extract and check claims from text
     */
    async checkText(text: string): Promise<{ message: string; results: ClaimCheckResponse[] }> {
        try {
            const response = await axios.post(`${API_URL}/factcheck/text`, {
                text,
            });
            return response.data;
        } catch (error) {
            console.error('Error checking text:', error);
            throw error;
        }
    }

    /**
     * Check fact-check API health
     */
    async checkHealth(): Promise<HealthResponse> {
        try {
            const response = await axios.get(`${API_URL}/factcheck/health`);
            return response.data;
        } catch (error) {
            console.error('Error checking health:', error);
            throw error;
        }
    }

    /**
     * Get server health
     */
    async checkServerHealth(): Promise<any> {
        try {
            const response = await axios.get(`${API_URL.replace('/api', '')}/health`);
            return response.data;
        } catch (error) {
            console.error('Error checking server health:', error);
            throw error;
        }
    }
}

export const factCheckApi = new FactCheckApi();
