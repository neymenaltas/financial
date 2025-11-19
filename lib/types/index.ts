// Fund Types
export interface Fund {
  id: string;
  name: string;
  code: string;
  description: string;
  totalValue: number;
  performance: number;
  risk: 'Low' | 'Medium' | 'High';
  category: string;
}

// Top Contribution Performance
export interface ContributionData {
  name: string;
  value: number;
  fullName: string;
}

// Performance Chart Data
export interface PerformanceDataPoint {
  date: string;
  value: number;
  timestamp: number;
}

export interface PerformanceData {
  fundName: string;
  data: PerformanceDataPoint[];
  currentValue: number;
  changePercent: number;
}

// Store Types
export interface FundStore {
  selectedFundId: string | null;
  setSelectedFundId: (id: string | null) => void;
  filters: {
    category: string;
    risk: string;
  };
  setFilters: (filters: Partial<FundStore['filters']>) => void;
}

// API Response Types
export interface FundListResponse {
  funds: Fund[];
  total: number;
}

export interface FundDetailResponse {
  fund: Fund;
  contributions: ContributionData[];
  performance: PerformanceData;
}
