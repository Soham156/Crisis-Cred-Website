export interface IClaim {
  id: string;
  userId: string;
  claimText: string;
  claimType: 'text' | 'image' | 'voice' | 'video';
  category: string;
  truthScore: number;
  confidence: number;
  verdict: 'true' | 'false' | 'misleading' | 'unverified';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  sources: Array<{
    name: string;
    url: string;
    reliability: number;
  }>;
  evidenceRetrieved: string[];
  sentimentAnalysis: {
    tone: string;
    emotionalScore: number;
  };
  manipulationDetection?: {
    isManipulated: boolean;
    confidence: number;
    details: string;
  };
  spreadAnalysis?: {
    platforms: string[];
    reach: number;
    velocity: 'low' | 'medium' | 'high' | 'very-high';
  };
  fileUrl?: string;
  region?: string;
  language?: string;
  verificationSteps: Array<{
    step: string;
    status: 'completed' | 'in-progress' | 'failed';
    result: string;
    timestamp: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

// In-memory claim storage
export const claims: Map<string, IClaim> = new Map();

export const createClaim = (claimData: Omit<IClaim, 'id' | 'createdAt' | 'updatedAt'>): IClaim => {
  const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
  const claim: IClaim = {
    ...claimData,
    id,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  claims.set(id, claim);
  return claim;
};

export const findClaimById = (id: string): IClaim | undefined => {
  return claims.get(id);
};

export const findClaimsByUserId = (userId: string): IClaim[] => {
  return Array.from(claims.values()).filter(claim => claim.userId === userId);
};

export const updateClaim = (id: string, updates: Partial<IClaim>): IClaim | undefined => {
  const claim = claims.get(id);
  if (!claim) return undefined;
  
  const updatedClaim = { ...claim, ...updates, updatedAt: new Date() };
  claims.set(id, updatedClaim);
  return updatedClaim;
};

export const deleteClaim = (id: string): boolean => {
  return claims.delete(id);
};

export const getAllClaims = (): IClaim[] => {
  return Array.from(claims.values());
};

