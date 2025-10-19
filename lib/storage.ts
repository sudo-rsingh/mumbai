import { FinancialProfile, Transaction, IncomeStream, FinancialGoal, Asset, Liability } from './types';

const STORAGE_KEY = 'financial_profile';

export const storage = {
  getProfile: (): FinancialProfile | null => {
    if (typeof window === 'undefined') return null;
    
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return null;
      
      const profile = JSON.parse(data);
      
      // Migrate old profiles to include assets and liabilities
      if (!profile.assets) profile.assets = [];
      if (!profile.liabilities) profile.liabilities = [];
      
      return profile;
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  },

  saveProfile: (profile: FinancialProfile): void => {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  },

  updateTransactions: (transactions: Transaction[]): void => {
    const profile = storage.getProfile();
    if (profile) {
      profile.transactions = transactions;
      storage.saveProfile(profile);
    }
  },

  updateIncomeStreams: (incomeStreams: IncomeStream[]): void => {
    const profile = storage.getProfile();
    if (profile) {
      profile.incomeStreams = incomeStreams;
      storage.saveProfile(profile);
    }
  },

  updateGoals: (goals: FinancialGoal[]): void => {
    const profile = storage.getProfile();
    if (profile) {
      profile.goals = goals;
      storage.saveProfile(profile);
    }
  },

  clearProfile: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  },

  initializeProfile: (): FinancialProfile => {
    return {
      transactions: [],
      incomeStreams: [],
      goals: [],
      assets: [],
      liabilities: [],
      employmentType: 'full-time',
      riskTolerance: 'moderate',
    };
  },

  updateAssets: (assets: Asset[]): void => {
    const profile = storage.getProfile();
    if (profile) {
      profile.assets = assets;
      storage.saveProfile(profile);
    }
  },

  updateLiabilities: (liabilities: Liability[]): void => {
    const profile = storage.getProfile();
    if (profile) {
      profile.liabilities = liabilities;
      storage.saveProfile(profile);
    }
  },
};

