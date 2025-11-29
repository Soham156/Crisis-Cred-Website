export interface IReport {
  id: string;
  userId: string;
  title: string;
  description?: string;
  reportType: 'individual' | 'batch' | 'analytics' | 'trend';
  claims: string[];
  generatedAt: Date;
  format: 'pdf' | 'csv' | 'json';
  fileUrl?: string;
  metadata: {
    totalClaims: number;
    trueClaims: number;
    falseClaims: number;
    misleadingClaims: number;
    averageTruthScore: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

// In-memory report storage
export const reports: Map<string, IReport> = new Map();

export const createReport = (reportData: Omit<IReport, 'id' | 'createdAt' | 'updatedAt'>): IReport => {
  const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
  const report: IReport = {
    ...reportData,
    id,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  reports.set(id, report);
  return report;
};

export const findReportById = (id: string): IReport | undefined => {
  return reports.get(id);
};

export const findReportsByUserId = (userId: string): IReport[] => {
  return Array.from(reports.values()).filter(report => report.userId === userId);
};

export const updateReport = (id: string, updates: Partial<IReport>): IReport | undefined => {
  const report = reports.get(id);
  if (!report) return undefined;
  
  const updatedReport = { ...report, ...updates, updatedAt: new Date() };
  reports.set(id, updatedReport);
  return updatedReport;
};

export const deleteReport = (id: string): boolean => {
  return reports.delete(id);
};

export const getAllReports = (): IReport[] => {
  return Array.from(reports.values());
};

