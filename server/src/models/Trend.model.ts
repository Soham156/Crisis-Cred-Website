export interface ITrend {
  id: string;
  topic: string;
  claimCount: number;
  falseRate: number;
  velocity: 'low' | 'medium' | 'high' | 'very-high';
  status: 'normal' | 'warning' | 'critical';
  affectedRegions: string[];
  platforms: string[];
  category: string;
  firstDetected: Date;
  lastUpdated: Date;
  severity: 'low' | 'medium' | 'high';
  relatedClaims: string[];
  createdAt: Date;
  updatedAt: Date;
}

// In-memory trend storage
export const trends: Map<string, ITrend> = new Map();

export const createTrend = (trendData: Omit<ITrend, 'id' | 'createdAt' | 'updatedAt'>): ITrend => {
  const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
  const trend: ITrend = {
    ...trendData,
    id,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  trends.set(id, trend);
  return trend;
};

export const findTrendById = (id: string): ITrend | undefined => {
  return trends.get(id);
};

export const findTrendByTopic = (topic: string): ITrend | undefined => {
  return Array.from(trends.values()).find(trend => trend.topic === topic);
};

export const updateTrend = (id: string, updates: Partial<ITrend>): ITrend | undefined => {
  const trend = trends.get(id);
  if (!trend) return undefined;
  
  const updatedTrend = { ...trend, ...updates, updatedAt: new Date() };
  trends.set(id, updatedTrend);
  return updatedTrend;
};

export const deleteTrend = (id: string): boolean => {
  return trends.delete(id);
};

export const getAllTrends = (): ITrend[] => {
  return Array.from(trends.values());
};

export const getTrendsByCategory = (category: string): ITrend[] => {
  return Array.from(trends.values()).filter(trend => trend.category === category);
};

