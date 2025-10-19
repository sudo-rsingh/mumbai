export interface Transaction {
  id: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  description: string;
  date: string;
  isRecurring?: boolean;
}

export interface IncomeStream {
  id: string;
  source: string;
  amount: number;
  frequency: 'one-time' | 'daily' | 'weekly' | 'bi-weekly' | 'monthly' | 'irregular';
  date: string;
  reliability: 'consistent' | 'variable' | 'uncertain';
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  priority: 'high' | 'medium' | 'low';
  fundingSourceIds?: string[]; // IDs of assets used to fund this goal
  allocationStrategy?: 'save-new' | 'liquidate-asset' | 'mixed'; // How to fund the goal
}

export interface Asset {
  id: string;
  name: string;
  type: 'stocks' | 'mutual-funds' | 'real-estate' | 'gold' | 'crypto' | 'fixed-deposit' | 'ppf' | 'bonds' | 'other';
  currentValue: number;
  purchaseValue?: number;
  purchaseDate?: string;
  notes?: string;
}

export interface Liability {
  id: string;
  name: string;
  type: 'loan-given' | 'loan-taken' | 'credit-card' | 'personal-loan' | 'home-loan' | 'education-loan' | 'other';
  amount: number;
  interestRate?: number;
  dueDate?: string;
  personName?: string; // For loans given to/taken from friends
  notes?: string;
}

export interface SpendingPattern {
  category: string;
  totalAmount: number;
  transactionCount: number;
  averageAmount: number;
  trend: 'increasing' | 'stable' | 'decreasing';
  percentageOfIncome: number;
}

export interface IncomePattern {
  totalIncome: number;
  averageMonthlyIncome: number;
  variability: number; // coefficient of variation
  streams: {
    source: string;
    contribution: number;
    reliability: string;
  }[];
}

export interface Risk {
  id: string;
  type: 'overspending' | 'irregular-income' | 'no-emergency-fund' | 'high-debt' | 'no-savings';
  severity: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  recommendation: string;
}

export interface Recommendation {
  id: string;
  category: 'saving' | 'spending' | 'investing' | 'debt' | 'income';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  actionItems: string[];
  potentialImpact: string;
}

export interface FinancialProfile {
  transactions: Transaction[];
  incomeStreams: IncomeStream[];
  goals: FinancialGoal[];
  assets: Asset[];
  liabilities: Liability[];
  employmentType: 'full-time' | 'part-time' | 'gig-worker' | 'informal' | 'self-employed' | 'mixed';
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
}

export interface AnalysisResult {
  spendingPatterns: SpendingPattern[];
  incomePattern: IncomePattern;
  risks: Risk[];
  recommendations: Recommendation[];
  insights: {
    savingsRate: number;
    burnRate: number;
    monthsOfRunway: number;
    financialHealthScore: number;
    totalAssets?: number;
    totalLiabilities?: number;
    netWorth?: number;
  };
}

