import {
  Transaction,
  IncomeStream,
  FinancialProfile,
  SpendingPattern,
  IncomePattern,
  Risk,
  Recommendation,
  AnalysisResult,
} from './types';

export class FinancialCoachAgent {
  /**
   * Analyze spending patterns from transactions
   */
  analyzeSpendingPatterns(transactions: Transaction[], totalIncome: number): SpendingPattern[] {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    // Group by category
    const categoryMap = new Map<string, Transaction[]>();
    expenses.forEach(t => {
      if (!categoryMap.has(t.category)) {
        categoryMap.set(t.category, []);
      }
      categoryMap.get(t.category)!.push(t);
    });

    const patterns: SpendingPattern[] = [];
    
    categoryMap.forEach((txns, category) => {
      const totalAmount = txns.reduce((sum, t) => sum + t.amount, 0);
      const transactionCount = txns.length;
      const averageAmount = totalAmount / transactionCount;
      
      // Determine trend (simple heuristic: compare first half vs second half)
      const midpoint = Math.floor(txns.length / 2);
      const firstHalfAvg = txns.slice(0, midpoint).reduce((sum, t) => sum + t.amount, 0) / midpoint || 0;
      const secondHalfAvg = txns.slice(midpoint).reduce((sum, t) => sum + t.amount, 0) / (txns.length - midpoint) || 0;
      
      let trend: 'increasing' | 'stable' | 'decreasing' = 'stable';
      if (secondHalfAvg > firstHalfAvg * 1.2) trend = 'increasing';
      else if (secondHalfAvg < firstHalfAvg * 0.8) trend = 'decreasing';
      
      const percentageOfIncome = totalIncome > 0 ? (totalAmount / totalIncome) * 100 : 0;
      
      patterns.push({
        category,
        totalAmount,
        transactionCount,
        averageAmount,
        trend,
        percentageOfIncome,
      });
    });

    return patterns.sort((a, b) => b.totalAmount - a.totalAmount);
  }

  /**
   * Analyze income patterns and variability
   */
  analyzeIncomePattern(incomeStreams: IncomeStream[], transactions: Transaction[]): IncomePattern {
    const incomeTransactions = transactions.filter(t => t.type === 'income');
    const allIncome = [...incomeStreams.map(s => s.amount), ...incomeTransactions.map(t => t.amount)];
    
    const totalIncome = allIncome.reduce((sum, amount) => sum + amount, 0);
    const averageMonthlyIncome = totalIncome / Math.max(1, this.getMonthSpan(transactions));
    
    // Calculate coefficient of variation for variability
    const mean = totalIncome / allIncome.length || 1;
    const variance = allIncome.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / allIncome.length;
    const stdDev = Math.sqrt(variance);
    const variability = (stdDev / mean) * 100;

    // Group by source
    const sourceMap = new Map<string, { amount: number; reliability: string }>();
    incomeStreams.forEach(stream => {
      if (!sourceMap.has(stream.source)) {
        sourceMap.set(stream.source, { amount: 0, reliability: stream.reliability });
      }
      sourceMap.get(stream.source)!.amount += stream.amount;
    });

    const streams = Array.from(sourceMap.entries()).map(([source, data]) => ({
      source,
      contribution: totalIncome > 0 ? (data.amount / totalIncome) * 100 : 0,
      reliability: data.reliability,
    }));

    return {
      totalIncome,
      averageMonthlyIncome,
      variability,
      streams,
    };
  }

  /**
   * Identify financial risks
   */
  identifyRisks(
    profile: FinancialProfile,
    spendingPatterns: SpendingPattern[],
    incomePattern: IncomePattern
  ): Risk[] {
    const risks: Risk[] = [];
    const totalExpenses = spendingPatterns.reduce((sum, p) => sum + p.totalAmount, 0);
    const savingsRate = incomePattern.totalIncome > 0 
      ? ((incomePattern.totalIncome - totalExpenses) / incomePattern.totalIncome) * 100 
      : 0;

    // Risk 1: Overspending
    if (totalExpenses > incomePattern.totalIncome) {
      risks.push({
        id: 'risk-overspending',
        type: 'overspending',
        severity: 'critical',
        message: `You're spending ${((totalExpenses / incomePattern.totalIncome - 1) * 100).toFixed(1)}% more than you earn`,
        recommendation: 'Immediate action needed: Identify and cut non-essential expenses. Focus on high-spending categories.',
      });
    }

    // Risk 2: Irregular income
    if (incomePattern.variability > 50 && profile.employmentType !== 'full-time') {
      risks.push({
        id: 'risk-irregular-income',
        type: 'irregular-income',
        severity: 'high',
        message: `Your income varies by ${incomePattern.variability.toFixed(1)}%, making budgeting challenging`,
        recommendation: 'Build a larger emergency fund (6-12 months). Consider diversifying income streams or finding anchor clients.',
      });
    }

    // Risk 3: Low or no savings
    if (savingsRate < 10 && savingsRate >= 0) {
      risks.push({
        id: 'risk-low-savings',
        type: 'no-savings',
        severity: 'high',
        message: `Your savings rate is only ${savingsRate.toFixed(1)}%, which is below the recommended 20%`,
        recommendation: 'Implement the 50/30/20 rule: 50% needs, 30% wants, 20% savings. Start with automating even small savings.',
      });
    }

    // Risk 4: High spending in discretionary categories
    const discretionaryCategories = ['entertainment', 'dining', 'shopping', 'subscriptions'];
    const discretionarySpending = spendingPatterns
      .filter(p => discretionaryCategories.includes(p.category.toLowerCase()))
      .reduce((sum, p) => sum + p.totalAmount, 0);
    
    if (discretionarySpending > incomePattern.totalIncome * 0.3) {
      risks.push({
        id: 'risk-high-discretionary',
        type: 'overspending',
        severity: 'medium',
        message: `Discretionary spending is ${((discretionarySpending / incomePattern.totalIncome) * 100).toFixed(1)}% of income`,
        recommendation: 'Review subscriptions and dining expenses. Consider the 24-hour rule before non-essential purchases.',
      });
    }

    // Risk 5: Increasing spending trends
    const increasingCategories = spendingPatterns.filter(p => p.trend === 'increasing');
    if (increasingCategories.length > 0 && increasingCategories.some(c => c.percentageOfIncome > 15)) {
      const topIncreasing = increasingCategories[0];
      risks.push({
        id: 'risk-increasing-trend',
        type: 'overspending',
        severity: 'medium',
        message: `${topIncreasing.category} spending is increasing and now represents ${topIncreasing.percentageOfIncome.toFixed(1)}% of income`,
        recommendation: `Monitor and set a budget cap for ${topIncreasing.category}. Track each expense in this category.`,
      });
    }

    return risks;
  }

  /**
   * Generate personalized recommendations
   */
  generateRecommendations(
    profile: FinancialProfile,
    spendingPatterns: SpendingPattern[],
    incomePattern: IncomePattern,
    risks: Risk[]
  ): Recommendation[] {
    const recommendations: Recommendation[] = [];
    const totalExpenses = spendingPatterns.reduce((sum, p) => sum + p.totalAmount, 0);
    const savingsRate = incomePattern.totalIncome > 0 
      ? ((incomePattern.totalIncome - totalExpenses) / incomePattern.totalIncome) * 100 
      : 0;

    // For gig workers and irregular income
    if (profile.employmentType === 'gig-worker' || profile.employmentType === 'informal' || incomePattern.variability > 40) {
      recommendations.push({
        id: 'rec-irregular-income',
        category: 'income',
        priority: 'high',
        title: 'Stabilize Your Irregular Income',
        description: 'Your income varies significantly. Build financial resilience with these strategies.',
        actionItems: [
          'Create a bare-bones budget based on your lowest monthly income',
          'Build a 6-12 month emergency fund in a high-yield savings account',
          'Track income peaks and valleys to identify patterns',
          'Consider diversifying with a part-time stable income source',
          'Set aside 30-40% of high-income months for low-income months',
        ],
        potentialImpact: 'Reduces financial stress and prevents debt during low-income periods',
      });
    }

    // Spending optimization - only recommend if spending is actually high
    if (spendingPatterns.length > 0) {
      const topCategory = spendingPatterns[0];
      
      // Define category-specific thresholds (as percentage of income)
      const categoryThresholds: { [key: string]: number } = {
        'Housing': 30,      // Housing above 30% needs attention
        'Rent': 30,
        'Food': 15,         // Food above 15% is high
        'Groceries': 15,
        'Transportation': 15,
        'Transport': 15,
        'Entertainment': 10,
        'Shopping': 10,
        'Utilities': 10,
        'Healthcare': 10,
        'Health': 10,
        'Education': 20,
      };

      // Essential categories that should NOT be recommended for cutting unless extremely high
      const essentialCategories = ['Food', 'Groceries', 'Healthcare', 'Health', 'Medicine', 'Medical'];
      
      // Get threshold for this category (default 15% for unknown categories)
      const threshold = categoryThresholds[topCategory.category] || 15;
      const isEssential = essentialCategories.some(cat => 
        topCategory.category.toLowerCase().includes(cat.toLowerCase())
      );
      
      // Only recommend optimization if:
      // 1. Spending is above the threshold, OR
      // 2. It's trending up significantly and savings rate is low, OR
      // 3. Spending is very high (>25% for non-essential, >40% for essential)
      const shouldRecommend = 
        topCategory.percentageOfIncome > threshold ||
        (topCategory.trend === 'increasing' && savingsRate < 10 && topCategory.percentageOfIncome > 10) ||
        (isEssential && topCategory.percentageOfIncome > 40) ||
        (!isEssential && topCategory.percentageOfIncome > 25);

      if (shouldRecommend) {
        // Adjust messaging for essential vs non-essential categories
        const actionItems = isEssential && topCategory.percentageOfIncome < 20
          ? [
              `Your ${topCategory.category} spending is reasonable at ${topCategory.percentageOfIncome.toFixed(1)}% of income`,
              'Look for quality within budget - compare prices but prioritize health/nutrition',
              'Track spending to ensure it stays sustainable',
              'Consider bulk buying or discount days for staples',
            ]
          : [
              `Review each ${topCategory.category} transaction for unnecessary spending`,
              'Look for lower-cost alternatives or negotiate better rates',
              'Set a monthly budget limit 10-15% below current spending',
              'Use cash or designated account for this category to increase awareness',
            ];

        const priority = isEssential && topCategory.percentageOfIncome < 25
          ? 'low'  // Don't make essential spending at reasonable levels a high priority
          : savingsRate < 10 ? 'urgent' : 'high';

        recommendations.push({
          id: 'rec-optimize-spending',
          category: 'spending',
          priority,
          title: `${isEssential && topCategory.percentageOfIncome < 20 ? 'Monitor' : 'Optimize'} Your ${topCategory.category} Spending`,
          description: `${topCategory.category} is your largest expense at ₹${topCategory.totalAmount.toFixed(2)} (${topCategory.percentageOfIncome.toFixed(1)}% of income)${topCategory.percentageOfIncome > threshold ? ' - above recommended threshold' : ''}`,
          actionItems,
          potentialImpact: isEssential && topCategory.percentageOfIncome < 20
            ? 'Maintain healthy spending while staying aware of costs'
            : `Reducing by 20% could save ₹${(topCategory.totalAmount * 0.2).toFixed(2)}/period`,
        });
      }
    }

    // Savings recommendation
    if (savingsRate < 20) {
      const targetSavings = incomePattern.averageMonthlyIncome * 0.2;
      const currentSavings = (incomePattern.totalIncome - totalExpenses) / this.getMonthSpan(profile.transactions);
      const gap = targetSavings - currentSavings;
      
      recommendations.push({
        id: 'rec-increase-savings',
        category: 'saving',
        priority: 'high',
        title: 'Build Your Savings Habit',
        description: `Your current savings rate is ${savingsRate.toFixed(1)}%. Aim for at least 20%.`,
        actionItems: [
          `Automate savings of ₹${(gap / 4).toFixed(2)} weekly as a starting point`,
          'Use the "pay yourself first" method - save before spending',
          'Start a savings challenge: save ₹50 in week 1, ₹100 in week 2, etc.',
          'Open a separate savings account to avoid temptation',
          'Track your progress visually with a savings tracker',
        ],
        potentialImpact: `Reaching 20% savings rate means ₹${targetSavings.toFixed(2)}/month for goals`,
      });
    }

    // Goal-based recommendations
    if (profile.goals.length > 0) {
      const highPriorityGoals = profile.goals.filter(g => g.priority === 'high');
      if (highPriorityGoals.length > 0) {
        const goal = highPriorityGoals[0];
        const remaining = goal.targetAmount - goal.currentAmount;
        const monthsLeft = this.getMonthsUntil(goal.deadline);
        const monthlyRequired = monthsLeft > 0 ? remaining / monthsLeft : remaining;

        recommendations.push({
          id: 'rec-goal-planning',
          category: 'saving',
          priority: 'high',
          title: `Action Plan for "${goal.name}"`,
          description: `You need ₹${remaining.toFixed(2)} more in ${monthsLeft} months`,
          actionItems: [
            `Save ₹${monthlyRequired.toFixed(2)} per month to reach your goal`,
            'Identify specific expenses to reduce to fund this goal',
            'Consider side gigs or freelance work to boost income',
            'Break down into weekly targets: ₹' + (monthlyRequired / 4).toFixed(2) + ' per week',
            'Review progress bi-weekly and adjust as needed',
          ],
          potentialImpact: `Achieving this goal will improve your financial security and peace of mind`,
        });
      }
    }

    // Investment recommendation for those with good savings
    if (savingsRate > 20 && incomePattern.totalIncome > totalExpenses * 2) {
      recommendations.push({
        id: 'rec-start-investing',
        category: 'investing',
        priority: 'medium',
        title: 'Start Growing Your Wealth',
        description: "You're in a strong position to begin investing for long-term growth",
        actionItems: [
          'Start with low-cost index funds or ETFs for diversification',
          'Consider a mix based on your risk tolerance: conservative (60% debt, 40% equity)',
          'Set up automatic monthly investments (SIP) even with small amounts',
          'Learn about tax-advantaged accounts (PPF, ELSS, NPS)',
          'Keep 3-6 months of expenses in liquid emergency fund before investing more',
        ],
        potentialImpact: 'Historical returns of 10-12% annually vs 3-4% in savings accounts',
      });
    }

    // Debt management (if applicable)
    const debtCategory = spendingPatterns.find(p => 
      p.category.toLowerCase().includes('debt') || 
      p.category.toLowerCase().includes('loan') ||
      p.category.toLowerCase().includes('emi')
    );
    
    if (debtCategory && debtCategory.percentageOfIncome > 30) {
      recommendations.push({
        id: 'rec-debt-management',
        category: 'debt',
        priority: 'urgent',
        title: 'Prioritize Debt Reduction',
        description: `Debt payments are ${debtCategory.percentageOfIncome.toFixed(1)}% of income - above the healthy 30% threshold`,
        actionItems: [
          'List all debts with interest rates and balances',
          'Use avalanche method: pay minimums on all, extra to highest interest debt',
          'Consider debt consolidation if you have multiple high-interest loans',
          'Negotiate with lenders for lower interest rates',
          'Avoid taking new debt while paying off existing loans',
        ],
        potentialImpact: 'Reducing debt frees up income for savings and reduces stress',
      });
    }

    return recommendations.sort((a, b) => {
      const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }

  /**
   * Calculate financial health score (0-100)
   */
  calculateFinancialHealthScore(
    incomePattern: IncomePattern,
    spendingPatterns: SpendingPattern[],
    risks: Risk[]
  ): number {
    let score = 100;
    
    const totalExpenses = spendingPatterns.reduce((sum, p) => sum + p.totalAmount, 0);
    const savingsRate = incomePattern.totalIncome > 0 
      ? ((incomePattern.totalIncome - totalExpenses) / incomePattern.totalIncome) * 100 
      : 0;

    // Deduct for negative savings
    if (savingsRate < 0) score -= 40;
    else if (savingsRate < 10) score -= 25;
    else if (savingsRate < 20) score -= 10;

    // Deduct for income variability
    if (incomePattern.variability > 70) score -= 20;
    else if (incomePattern.variability > 50) score -= 15;
    else if (incomePattern.variability > 30) score -= 10;

    // Deduct for risks
    risks.forEach(risk => {
      if (risk.severity === 'critical') score -= 15;
      else if (risk.severity === 'high') score -= 10;
      else if (risk.severity === 'medium') score -= 5;
    });

    return Math.max(0, Math.min(100, score));
  }

  /**
   * Main analysis function
   */
  analyzeFinancialProfile(profile: FinancialProfile): AnalysisResult {
    // Analyze patterns
    const incomePattern = this.analyzeIncomePattern(profile.incomeStreams, profile.transactions);
    const spendingPatterns = this.analyzeSpendingPatterns(profile.transactions, incomePattern.totalIncome);
    
    // Identify risks
    const risks = this.identifyRisks(profile, spendingPatterns, incomePattern);
    
    // Generate recommendations
    const recommendations = this.generateRecommendations(profile, spendingPatterns, incomePattern, risks);
    
    // Calculate metrics
    const totalExpenses = spendingPatterns.reduce((sum, p) => sum + p.totalAmount, 0);
    const savingsRate = incomePattern.totalIncome > 0 
      ? ((incomePattern.totalIncome - totalExpenses) / incomePattern.totalIncome) * 100 
      : 0;
    const burnRate = totalExpenses / this.getMonthSpan(profile.transactions);
    const monthsOfRunway = incomePattern.averageMonthlyIncome > 0 
      ? (incomePattern.totalIncome - totalExpenses) / burnRate 
      : 0;
    const financialHealthScore = this.calculateFinancialHealthScore(incomePattern, spendingPatterns, risks);

    // Calculate net worth
    const totalAssets = (profile.assets || []).reduce((sum, a) => sum + a.currentValue, 0);
    const totalLiabilities = (profile.liabilities || []).reduce((sum, l) => sum + l.amount, 0);
    const netWorth = totalAssets - totalLiabilities;

    return {
      spendingPatterns,
      incomePattern,
      risks,
      recommendations,
      insights: {
        savingsRate,
        burnRate,
        monthsOfRunway: Math.max(0, monthsOfRunway),
        financialHealthScore,
        totalAssets,
        totalLiabilities,
        netWorth,
      },
    };
  }

  /**
   * Helper: Get span of months covered by transactions
   */
  private getMonthSpan(transactions: Transaction[]): number {
    if (transactions.length === 0) return 1;
    
    const dates = transactions.map(t => new Date(t.date).getTime());
    const minDate = Math.min(...dates);
    const maxDate = Math.max(...dates);
    const monthSpan = (maxDate - minDate) / (1000 * 60 * 60 * 24 * 30);
    
    return Math.max(1, Math.ceil(monthSpan));
  }

  /**
   * Helper: Get months until a date
   */
  private getMonthsUntil(dateString: string): number {
    const target = new Date(dateString);
    const now = new Date();
    const months = (target.getFullYear() - now.getFullYear()) * 12 + 
                   (target.getMonth() - now.getMonth());
    return Math.max(0, months);
  }
}

// Singleton instance
export const financialAgent = new FinancialCoachAgent();

