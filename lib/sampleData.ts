import { FinancialProfile, Transaction, IncomeStream, FinancialGoal } from './types';
import { generateId } from './utils';

/**
 * Generate sample data for demonstration purposes
 */
export function generateSampleData(): FinancialProfile {
  const today = new Date();
  const getDate = (daysAgo: number) => {
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  };

  // Sample transactions for the past 60 days
  const transactions: Transaction[] = [
    // Income
    { id: generateId(), amount: 45000, type: 'income', category: 'Salary', description: 'Monthly salary', date: getDate(30), isRecurring: true },
    { id: generateId(), amount: 12000, type: 'income', category: 'Freelance', description: 'Web design project', date: getDate(25), isRecurring: false },
    { id: generateId(), amount: 8000, type: 'income', category: 'Freelance', description: 'Logo design', date: getDate(15), isRecurring: false },
    { id: generateId(), amount: 3500, type: 'income', category: 'Investment', description: 'Dividend payment', date: getDate(10), isRecurring: false },
    
    // Housing
    { id: generateId(), amount: 15000, type: 'expense', category: 'Housing', description: 'Monthly rent', date: getDate(28), isRecurring: true },
    { id: generateId(), amount: 1500, type: 'expense', category: 'Utilities', description: 'Electricity bill', date: getDate(20), isRecurring: true },
    { id: generateId(), amount: 800, type: 'expense', category: 'Utilities', description: 'Water bill', date: getDate(18), isRecurring: true },
    { id: generateId(), amount: 1200, type: 'expense', category: 'Utilities', description: 'Internet & phone', date: getDate(15), isRecurring: true },
    
    // Food
    { id: generateId(), amount: 3500, type: 'expense', category: 'Food', description: 'Grocery shopping', date: getDate(27), isRecurring: false },
    { id: generateId(), amount: 2800, type: 'expense', category: 'Food', description: 'Grocery shopping', date: getDate(20), isRecurring: false },
    { id: generateId(), amount: 1200, type: 'expense', category: 'Food', description: 'Restaurant', date: getDate(22), isRecurring: false },
    { id: generateId(), amount: 800, type: 'expense', category: 'Food', description: 'Food delivery', date: getDate(16), isRecurring: false },
    { id: generateId(), amount: 600, type: 'expense', category: 'Food', description: 'Cafe', date: getDate(12), isRecurring: false },
    { id: generateId(), amount: 3200, type: 'expense', category: 'Food', description: 'Grocery shopping', date: getDate(13), isRecurring: false },
    { id: generateId(), amount: 900, type: 'expense', category: 'Food', description: 'Restaurant', date: getDate(8), isRecurring: false },
    { id: generateId(), amount: 2500, type: 'expense', category: 'Food', description: 'Grocery shopping', date: getDate(6), isRecurring: false },
    
    // Transportation
    { id: generateId(), amount: 2500, type: 'expense', category: 'Transportation', description: 'Fuel', date: getDate(25), isRecurring: false },
    { id: generateId(), amount: 450, type: 'expense', category: 'Transportation', description: 'Uber rides', date: getDate(23), isRecurring: false },
    { id: generateId(), amount: 2200, type: 'expense', category: 'Transportation', description: 'Fuel', date: getDate(12), isRecurring: false },
    { id: generateId(), amount: 350, type: 'expense', category: 'Transportation', description: 'Auto fare', date: getDate(10), isRecurring: false },
    { id: generateId(), amount: 600, type: 'expense', category: 'Transportation', description: 'Uber rides', date: getDate(5), isRecurring: false },
    
    // Entertainment
    { id: generateId(), amount: 1500, type: 'expense', category: 'Entertainment', description: 'Movie & dinner', date: getDate(24), isRecurring: false },
    { id: generateId(), amount: 800, type: 'expense', category: 'Entertainment', description: 'Concert tickets', date: getDate(14), isRecurring: false },
    { id: generateId(), amount: 499, type: 'expense', category: 'Entertainment', description: 'Netflix subscription', date: getDate(5), isRecurring: true },
    { id: generateId(), amount: 299, type: 'expense', category: 'Entertainment', description: 'Spotify subscription', date: getDate(5), isRecurring: true },
    
    // Shopping
    { id: generateId(), amount: 3500, type: 'expense', category: 'Shopping', description: 'Clothing', date: getDate(21), isRecurring: false },
    { id: generateId(), amount: 1200, type: 'expense', category: 'Shopping', description: 'Electronics accessories', date: getDate(17), isRecurring: false },
    { id: generateId(), amount: 800, type: 'expense', category: 'Shopping', description: 'Books', date: getDate(11), isRecurring: false },
    
    // Healthcare
    { id: generateId(), amount: 1500, type: 'expense', category: 'Healthcare', description: 'Doctor consultation', date: getDate(19), isRecurring: false },
    { id: generateId(), amount: 850, type: 'expense', category: 'Healthcare', description: 'Medicines', date: getDate(18), isRecurring: false },
    { id: generateId(), amount: 2500, type: 'expense', category: 'Insurance', description: 'Health insurance premium', date: getDate(1), isRecurring: true },
    
    // Education
    { id: generateId(), amount: 3000, type: 'expense', category: 'Education', description: 'Online course', date: getDate(26), isRecurring: false },
    
    // Savings
    { id: generateId(), amount: 5000, type: 'expense', category: 'Savings', description: 'Monthly savings', date: getDate(29), isRecurring: true },
  ];

  // Sample income streams
  const incomeStreams: IncomeStream[] = [
    {
      id: generateId(),
      source: 'Full-time Job',
      amount: 45000,
      frequency: 'monthly',
      reliability: 'consistent',
      date: getDate(30),
    },
    {
      id: generateId(),
      source: 'Freelance Work',
      amount: 12000,
      frequency: 'irregular',
      reliability: 'variable',
      date: getDate(25),
    },
    {
      id: generateId(),
      source: 'Investment Returns',
      amount: 3500,
      frequency: 'monthly',
      reliability: 'consistent',
      date: getDate(10),
    },
  ];

  // Sample financial goals
  const goals: FinancialGoal[] = [
    {
      id: generateId(),
      name: 'Emergency Fund',
      targetAmount: 150000,
      currentAmount: 75000,
      deadline: new Date(today.getFullYear(), today.getMonth() + 6, 1).toISOString().split('T')[0],
      priority: 'high',
    },
    {
      id: generateId(),
      name: 'New Laptop',
      targetAmount: 80000,
      currentAmount: 30000,
      deadline: new Date(today.getFullYear(), today.getMonth() + 4, 1).toISOString().split('T')[0],
      priority: 'medium',
    },
    {
      id: generateId(),
      name: 'Vacation Fund',
      targetAmount: 50000,
      currentAmount: 15000,
      deadline: new Date(today.getFullYear(), today.getMonth() + 8, 1).toISOString().split('T')[0],
      priority: 'low',
    },
  ];

  return {
    transactions,
    incomeStreams,
    goals,
    employmentType: 'mixed',
    riskTolerance: 'moderate',
    assets: [],
    liabilities: [],
  };
}

