import { 
  Fund, 
  FundListResponse, 
  FundDetailResponse, 
  ContributionData, 
  PerformanceDataPoint 
} from '../types';

// Mock Funds Data
const mockFunds: Fund[] = [
  {
    id: '1',
    name: 'Global Equity Fund',
    code: 'GEF-001',
    description: 'Diversified global equity portfolio',
    totalValue: 15420000,
    performance: 12.5,
    risk: 'High',
    category: 'Equity'
  },
  {
    id: '2',
    name: 'Fixed Income Stable',
    code: 'FIS-002',
    description: 'Conservative fixed income strategy',
    totalValue: 8900000,
    performance: 4.2,
    risk: 'Low',
    category: 'Fixed Income'
  },
  {
    id: '3',
    name: 'Balanced Growth',
    code: 'BAL-003',
    description: 'Mixed asset allocation fund',
    totalValue: 12300000,
    performance: 8.7,
    risk: 'Medium',
    category: 'Balanced'
  },
  {
    id: '4',
    name: 'Emerging Markets',
    code: 'EMF-004',
    description: 'High growth emerging market exposure',
    totalValue: 6700000,
    performance: 15.3,
    risk: 'High',
    category: 'Equity'
  },
  {
    id: '5',
    name: 'Real Estate Investment',
    code: 'REI-005',
    description: 'Commercial and residential property fund',
    totalValue: 9500000,
    performance: 6.8,
    risk: 'Medium',
    category: 'Real Estate'
  }
];

// Generate mock contribution data
const generateContributions = (fundId: string): ContributionData[] => {
  const contributions = [
    { name: 'Fidelity SA...', fullName: 'Fidelity Strategic Assets', value: 0.54 },
    { name: 'FMR All Wea...', fullName: 'FMR All Weather Fund', value: 0.48 },
    { name: 'Fidelity SAI...', fullName: 'Fidelity Strategic AI', value: 0.44 },
    { name: 'FMR ED FX...', fullName: 'FMR ED FX ARP Model', value: 0.38 },
    { name: 'FMR Multi-A...', fullName: 'FMR Multi-Asset', value: 0.35 },
    { name: 'FMR Multi-A...', fullName: 'FMR Multi-Asset Beta', value: 0.28 },
    { name: 'FMR Kapital...', fullName: 'FMR Kapital Fund', value: 0.24 },
    { name: 'FMR Multi-A...', fullName: 'FMR Multi-Asset Plus', value: 0.12 },
    { name: 'FMR Risk Pr...', fullName: 'FMR Risk Premium', value: -0.15 },
    { name: 'FMR Risk Pr...', fullName: 'FMR Risk Premium II', value: -0.32 }
  ];

  // Vary slightly by fund
  return contributions.map(c => ({
    ...c,
    value: c.value + (Math.random() - 0.5) * 0.1
  }));
};

// Generate mock performance data
const generatePerformanceData = (fundId: string): PerformanceDataPoint[] => {
  const dataPoints: PerformanceDataPoint[] = [];
  const startDate = new Date('2023-01-01');
  const endDate = new Date('2024-11-19');
  
  let currentValue = 0;
  let currentDate = new Date(startDate);

  while (currentDate <= endDate) {
    // Simulate performance with some volatility
    const monthsSinceStart = (currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30);
    const trend = monthsSinceStart * 0.5; // Upward trend
    const volatility = (Math.random() - 0.5) * 5; // Random volatility
    const seasonality = Math.sin(monthsSinceStart / 3) * 2; // Seasonal pattern
    
    currentValue = trend + volatility + seasonality;

    dataPoints.push({
      date: currentDate.toISOString().split('T')[0],
      value: currentValue,
      timestamp: currentDate.getTime()
    });

    // Move to next month
    currentDate.setMonth(currentDate.getMonth() + 1);
  }

  return dataPoints;
};

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// API Functions
export const fakeBackend = {
  // Get all funds
  getFunds: async (): Promise<FundListResponse> => {
    await delay(300); // Simulate network delay
    
    return {
      funds: mockFunds,
      total: mockFunds.length
    };
  },

  // Get fund by ID
  getFundById: async (id: string): Promise<Fund | null> => {
    await delay(200);
    
    const fund = mockFunds.find(f => f.id === id);
    return fund || null;
  },

  // Get fund details with charts data
  getFundDetails: async (id: string): Promise<FundDetailResponse | null> => {
    await delay(400);
    
    const fund = mockFunds.find(f => f.id === id);
    
    if (!fund) return null;

    const contributions = generateContributions(id);
    const performanceData = generatePerformanceData(id);
    const currentValue = performanceData[performanceData.length - 1]?.value || 0;
    const previousValue = performanceData[performanceData.length - 30]?.value || 0;
    const changePercent = previousValue !== 0 
      ? ((currentValue - previousValue) / Math.abs(previousValue)) * 100 
      : 0;

    return {
      fund,
      contributions,
      performance: {
        fundName: fund.name,
        data: performanceData,
        currentValue,
        changePercent
      }
    };
  },

  // Search funds
  searchFunds: async (query: string): Promise<FundListResponse> => {
    await delay(250);
    
    const filtered = mockFunds.filter(f => 
      f.name.toLowerCase().includes(query.toLowerCase()) ||
      f.code.toLowerCase().includes(query.toLowerCase()) ||
      f.category.toLowerCase().includes(query.toLowerCase())
    );

    return {
      funds: filtered,
      total: filtered.length
    };
  }
};
