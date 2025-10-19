import { FinancialProfile, Transaction, IncomeStream, FinancialGoal, Asset, Liability } from '../types';
import { generateId } from '../utils';
import { financialAgent } from '../financialAgent';

/**
 * AI Agent Tools for Financial Coaching Agent
 * These tools allow the AI agent to interact with all website features
 */

export interface AgentContext {
  profile: FinancialProfile;
  updateProfile: (profile: FinancialProfile) => void;
}

/**
 * Tool: Add a transaction (income or expense)
 */
export async function addTransaction(
  context: AgentContext,
  params: {
    amount: number;
    type: 'income' | 'expense';
    category: string;
    description?: string;
    date?: string;
    isRecurring?: boolean;
  }
): Promise<string> {
  try {
    const transaction: Transaction = {
      id: generateId(),
      amount: params.amount,
      type: params.type,
      category: params.category,
      description: params.description || '',
      date: params.date || new Date().toISOString().split('T')[0],
      isRecurring: params.isRecurring || false,
    };

    const updatedProfile = {
      ...context.profile,
      transactions: [...context.profile.transactions, transaction],
    };

    context.updateProfile(updatedProfile);

    return `✓ Added ${params.type}: ${params.category} ₹${params.amount}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Add an income stream
 */
export async function addIncomeStream(
  context: AgentContext,
  params: {
    source: string;
    amount: number;
    frequency: 'one-time' | 'daily' | 'weekly' | 'bi-weekly' | 'monthly' | 'irregular';
    reliability: 'consistent' | 'variable' | 'uncertain';
    date?: string;
  }
): Promise<string> {
  try {
    const stream: IncomeStream = {
      id: generateId(),
      source: params.source,
      amount: params.amount,
      frequency: params.frequency,
      reliability: params.reliability,
      date: params.date || new Date().toISOString().split('T')[0],
    };

    const updatedProfile = {
      ...context.profile,
      incomeStreams: [...context.profile.incomeStreams, stream],
    };

    context.updateProfile(updatedProfile);

    return `✓ Added income: ${params.source} ₹${params.amount} (${params.frequency})`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Add a financial goal
 */
export async function addFinancialGoal(
  context: AgentContext,
  params: {
    name: string;
    targetAmount: number;
    currentAmount?: number;
    deadline: string;
    priority: 'high' | 'medium' | 'low';
    fundingSourceIds?: string[];
    allocationStrategy?: 'save-new' | 'liquidate-asset' | 'mixed';
  }
): Promise<string> {
  try {
    const goal: FinancialGoal = {
      id: generateId(),
      name: params.name,
      targetAmount: params.targetAmount,
      currentAmount: params.currentAmount || 0,
      deadline: params.deadline,
      priority: params.priority,
      fundingSourceIds: params.fundingSourceIds,
      allocationStrategy: params.allocationStrategy || 'save-new',
    };

    const updatedProfile = {
      ...context.profile,
      goals: [...context.profile.goals, goal],
    };

    context.updateProfile(updatedProfile);

    let response = `✓ Goal added: ${params.name} (Target: ₹${params.targetAmount})`;
    
    if (params.fundingSourceIds && params.fundingSourceIds.length > 0) {
      const assets = params.fundingSourceIds
        .map(id => context.profile.assets?.find(a => a.id === id))
        .filter(a => a !== undefined);
      
      if (assets.length > 0) {
        response += `\n  Funding Strategy: ${params.allocationStrategy || 'save-new'}`;
        response += `\n  Linked Assets: ${assets.map(a => a.name).join(', ')}`;
        const totalValue = assets.reduce((sum, a) => sum + a.currentValue, 0);
        response += `\n  Total Available: ₹${totalValue.toFixed(0)}`;
      }
    }

    return response;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Update a financial goal
 */
export async function updateFinancialGoal(
  context: AgentContext,
  params: {
    goalId: string;
    name?: string;
    targetAmount?: number;
    currentAmount?: number;
    deadline?: string;
    priority?: 'high' | 'medium' | 'low';
    fundingSourceIds?: string[];
    allocationStrategy?: 'save-new' | 'liquidate-asset' | 'mixed';
  }
): Promise<string> {
  try {
    const goalIndex = context.profile.goals.findIndex(g => g.id === params.goalId);

    if (goalIndex === -1) {
      return `Error: Goal with ID ${params.goalId} not found`;
    }

    const existingGoal = context.profile.goals[goalIndex];
    const updatedGoal: FinancialGoal = {
      ...existingGoal,
      ...(params.name !== undefined && { name: params.name }),
      ...(params.targetAmount !== undefined && { targetAmount: params.targetAmount }),
      ...(params.currentAmount !== undefined && { currentAmount: params.currentAmount }),
      ...(params.deadline !== undefined && { deadline: params.deadline }),
      ...(params.priority !== undefined && { priority: params.priority }),
      ...(params.fundingSourceIds !== undefined && { fundingSourceIds: params.fundingSourceIds }),
      ...(params.allocationStrategy !== undefined && { allocationStrategy: params.allocationStrategy }),
    };

    const updatedGoals = [...context.profile.goals];
    updatedGoals[goalIndex] = updatedGoal;

    const updatedProfile = {
      ...context.profile,
      goals: updatedGoals,
    };

    context.updateProfile(updatedProfile);

    const changes = [];
    if (params.name) changes.push(`name to "${params.name}"`);
    if (params.targetAmount) changes.push(`target to ₹${params.targetAmount}`);
    if (params.currentAmount !== undefined) changes.push(`progress to ₹${params.currentAmount}`);
    if (params.deadline) changes.push(`deadline to ${params.deadline}`);
    if (params.priority) changes.push(`priority to ${params.priority}`);

    return `✓ Updated goal: ${changes.join(', ')}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Delete a financial goal
 */
export async function deleteFinancialGoal(
  context: AgentContext,
  params: {
    goalId: string;
  }
): Promise<string> {
  try {
    const goalIndex = context.profile.goals.findIndex(g => g.id === params.goalId);

    if (goalIndex === -1) {
      return `Error: Goal with ID ${params.goalId} not found`;
    }

    const deletedGoal = context.profile.goals[goalIndex];
    const updatedGoals = context.profile.goals.filter(g => g.id !== params.goalId);

    const updatedProfile = {
      ...context.profile,
      goals: updatedGoals,
    };

    context.updateProfile(updatedProfile);

    return `✓ Deleted goal: ${deletedGoal.name}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Add an asset
 */
export async function addAsset(
  context: AgentContext,
  params: {
    name: string;
    type: 'stocks' | 'mutual-funds' | 'real-estate' | 'gold' | 'crypto' | 'fixed-deposit' | 'ppf' | 'bonds' | 'other';
    currentValue: number;
    purchaseValue?: number;
    purchaseDate?: string;
    notes?: string;
  }
): Promise<string> {
  try {
    const asset: Asset = {
      id: generateId(),
      name: params.name,
      type: params.type,
      currentValue: params.currentValue,
      purchaseValue: params.purchaseValue,
      purchaseDate: params.purchaseDate,
      notes: params.notes,
    };

    const updatedProfile = {
      ...context.profile,
      assets: [...(context.profile.assets || []), asset],
    };

    context.updateProfile(updatedProfile);

    return `✓ Added asset: ${params.name} (${params.type}) worth ₹${params.currentValue.toFixed(0)}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Update an asset
 */
export async function updateAsset(
  context: AgentContext,
  params: {
    assetId: string;
    name?: string;
    type?: Asset['type'];
    currentValue?: number;
    purchaseValue?: number;
    purchaseDate?: string;
    notes?: string;
  }
): Promise<string> {
  try {
    const assetIndex = (context.profile.assets || []).findIndex(a => a.id === params.assetId);

    if (assetIndex === -1) {
      return `Error: Asset with ID ${params.assetId} not found`;
    }

    const existingAsset = context.profile.assets[assetIndex];
    const updatedAsset: Asset = {
      ...existingAsset,
      ...(params.name !== undefined && { name: params.name }),
      ...(params.type !== undefined && { type: params.type }),
      ...(params.currentValue !== undefined && { currentValue: params.currentValue }),
      ...(params.purchaseValue !== undefined && { purchaseValue: params.purchaseValue }),
      ...(params.purchaseDate !== undefined && { purchaseDate: params.purchaseDate }),
      ...(params.notes !== undefined && { notes: params.notes }),
    };

    const updatedAssets = [...context.profile.assets];
    updatedAssets[assetIndex] = updatedAsset;

    const updatedProfile = {
      ...context.profile,
      assets: updatedAssets,
    };

    context.updateProfile(updatedProfile);

    return `✓ Updated asset: ${updatedAsset.name}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Delete an asset
 */
export async function deleteAsset(
  context: AgentContext,
  params: {
    assetId: string;
  }
): Promise<string> {
  try {
    const assetIndex = (context.profile.assets || []).findIndex(a => a.id === params.assetId);

    if (assetIndex === -1) {
      return `Error: Asset with ID ${params.assetId} not found`;
    }

    const deletedAsset = context.profile.assets[assetIndex];
    const updatedAssets = context.profile.assets.filter(a => a.id !== params.assetId);

    const updatedProfile = {
      ...context.profile,
      assets: updatedAssets,
    };

    context.updateProfile(updatedProfile);

    return `✓ Deleted asset: ${deletedAsset.name}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Add a liability
 */
export async function addLiability(
  context: AgentContext,
  params: {
    name: string;
    type: 'loan-given' | 'loan-taken' | 'credit-card' | 'personal-loan' | 'home-loan' | 'education-loan' | 'other';
    amount: number;
    interestRate?: number;
    dueDate?: string;
    personName?: string;
    notes?: string;
  }
): Promise<string> {
  try {
    const liability: Liability = {
      id: generateId(),
      name: params.name,
      type: params.type,
      amount: params.amount,
      interestRate: params.interestRate,
      dueDate: params.dueDate,
      personName: params.personName,
      notes: params.notes,
    };

    const updatedProfile = {
      ...context.profile,
      liabilities: [...(context.profile.liabilities || []), liability],
    };

    context.updateProfile(updatedProfile);

    const typeDesc = params.type === 'loan-given' ? 'lent' : 'borrowed';
    return `✓ Added liability: ${params.name} (${params.type}) - ₹${params.amount.toFixed(0)} ${typeDesc}${params.personName ? ` to/from ${params.personName}` : ''}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Update a liability
 */
export async function updateLiability(
  context: AgentContext,
  params: {
    liabilityId: string;
    name?: string;
    type?: Liability['type'];
    amount?: number;
    interestRate?: number;
    dueDate?: string;
    personName?: string;
    notes?: string;
  }
): Promise<string> {
  try {
    const liabilityIndex = (context.profile.liabilities || []).findIndex(l => l.id === params.liabilityId);

    if (liabilityIndex === -1) {
      return `Error: Liability with ID ${params.liabilityId} not found`;
    }

    const existingLiability = context.profile.liabilities[liabilityIndex];
    const updatedLiability: Liability = {
      ...existingLiability,
      ...(params.name !== undefined && { name: params.name }),
      ...(params.type !== undefined && { type: params.type }),
      ...(params.amount !== undefined && { amount: params.amount }),
      ...(params.interestRate !== undefined && { interestRate: params.interestRate }),
      ...(params.dueDate !== undefined && { dueDate: params.dueDate }),
      ...(params.personName !== undefined && { personName: params.personName }),
      ...(params.notes !== undefined && { notes: params.notes }),
    };

    const updatedLiabilities = [...context.profile.liabilities];
    updatedLiabilities[liabilityIndex] = updatedLiability;

    const updatedProfile = {
      ...context.profile,
      liabilities: updatedLiabilities,
    };

    context.updateProfile(updatedProfile);

    return `✓ Updated liability: ${updatedLiability.name}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Delete a liability
 */
export async function deleteLiability(
  context: AgentContext,
  params: {
    liabilityId: string;
  }
): Promise<string> {
  try {
    const liabilityIndex = (context.profile.liabilities || []).findIndex(l => l.id === params.liabilityId);

    if (liabilityIndex === -1) {
      return `Error: Liability with ID ${params.liabilityId} not found`;
    }

    const deletedLiability = context.profile.liabilities[liabilityIndex];
    const updatedLiabilities = context.profile.liabilities.filter(l => l.id !== params.liabilityId);

    const updatedProfile = {
      ...context.profile,
      liabilities: updatedLiabilities,
    };

    context.updateProfile(updatedProfile);

    return `✓ Deleted liability: ${deletedLiability.name}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Link assets to a goal
 */
export async function linkAssetsToGoal(
  context: AgentContext,
  params: {
    goalId: string;
    assetIds: string[];
    allocationStrategy: 'save-new' | 'liquidate-asset' | 'mixed';
  }
): Promise<string> {
  try {
    const goalIndex = context.profile.goals.findIndex(g => g.id === params.goalId);
    if (goalIndex === -1) {
      return `Error: Goal with ID ${params.goalId} not found`;
    }

    const goal = context.profile.goals[goalIndex];
    
    // Validate assets exist
    const validAssets = params.assetIds.filter(id => 
      context.profile.assets?.some(a => a.id === id)
    );

    if (validAssets.length !== params.assetIds.length) {
      return `Error: Some asset IDs are invalid`;
    }

    // Calculate total available from assets
    const totalAvailable = validAssets.reduce((sum, assetId) => {
      const asset = context.profile.assets?.find(a => a.id === assetId);
      return sum + (asset?.currentValue || 0);
    }, 0);

    const updatedGoal = {
      ...goal,
      fundingSourceIds: validAssets,
      allocationStrategy: params.allocationStrategy,
    };

    const updatedGoals = [...context.profile.goals];
    updatedGoals[goalIndex] = updatedGoal;

    const updatedProfile = {
      ...context.profile,
      goals: updatedGoals,
    };

    context.updateProfile(updatedProfile);

    const assets = validAssets.map(id => 
      context.profile.assets?.find(a => a.id === id)
    ).filter(a => a !== undefined);

    let response = `✓ Linked assets to goal: ${goal.name}\n`;
    response += `  Strategy: ${params.allocationStrategy}\n`;
    response += `  Linked Assets: ${assets.map(a => a.name).join(', ')}\n`;
    response += `  Total Available: ₹${totalAvailable.toFixed(0)}\n`;
    response += `  Goal Target: ₹${goal.targetAmount.toFixed(0)}\n`;
    
    if (totalAvailable >= goal.targetAmount) {
      response += `  ✓ Fully funded! You have enough to achieve this goal.`;
    } else {
      const shortfall = goal.targetAmount - totalAvailable;
      response += `  ⚠ Shortfall: ₹${shortfall.toFixed(0)} (${((shortfall / goal.targetAmount) * 100).toFixed(1)}% of target)`;
    }

    return response;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Get asset allocation recommendations
 */
export async function getAssetAllocationRecommendations(
  context: AgentContext,
  params: {
    goalId?: string;
  }
): Promise<string> {
  try {
    const assets = context.profile.assets || [];
    const goals = context.profile.goals || [];

    if (assets.length === 0) {
      return 'No assets found. Add assets to your wealth tracker first to get allocation recommendations.';
    }

    let response = '📊 Asset Allocation Recommendations\n\n';

    // Calculate current allocations
    const assetAllocations = assets.map(asset => {
      const allocatedGoals = goals.filter(g => g.fundingSourceIds?.includes(asset.id));
      const totalAllocated = allocatedGoals.reduce((sum, g) => {
        const sources = g.fundingSourceIds?.length || 1;
        return sum + (g.targetAmount / sources);
      }, 0);
      const available = Math.max(0, asset.currentValue - totalAllocated);
      
      return {
        asset,
        totalAllocated,
        available,
        allocatedGoals,
      };
    });

    // Total wealth
    const totalWealth = assets.reduce((sum, a) => sum + a.currentValue, 0);
    const totalAllocated = assetAllocations.reduce((sum, a) => sum + a.totalAllocated, 0);
    const totalAvailable = totalWealth - totalAllocated;

    response += `💰 Total Wealth: ₹${totalWealth.toFixed(0)}\n`;
    response += `🎯 Allocated to Goals: ₹${totalAllocated.toFixed(0)} (${((totalAllocated / totalWealth) * 100).toFixed(1)}%)\n`;
    response += `✨ Available: ₹${totalAvailable.toFixed(0)} (${((totalAvailable / totalWealth) * 100).toFixed(1)}%)\n\n`;

    // If specific goal requested
    if (params.goalId) {
      const goal = goals.find(g => g.id === params.goalId);
      if (!goal) {
        return `Error: Goal with ID ${params.goalId} not found`;
      }

      response += `🎯 Recommendations for: ${goal.name}\n`;
      response += `   Target: ₹${goal.targetAmount.toFixed(0)}\n\n`;

      // Find best assets for this goal
      const sortedAssets = assetAllocations
        .filter(a => a.available > 0)
        .sort((a, b) => b.available - a.available);

      if (sortedAssets.length === 0) {
        response += '⚠ No available assets. All assets are already allocated.\n';
        response += 'Consider: Save new money or reallocate existing goals.\n';
      } else {
        response += 'Suggested Assets to Link:\n';
        let remaining = goal.targetAmount;
        sortedAssets.forEach((allocation, i) => {
          if (remaining > 0 && i < 3) { // Show top 3
            const canUse = Math.min(allocation.available, remaining);
            response += `  ${i + 1}. ${allocation.asset.name}: ₹${canUse.toFixed(0)} (${allocation.asset.type})\n`;
            remaining -= canUse;
          }
        });

        if (remaining > 0) {
          response += `\n⚠ Additional funding needed: ₹${remaining.toFixed(0)}\n`;
          response += 'Consider: Mixed strategy (part asset, part new savings)\n';
        } else {
          response += '\n✓ Can be fully funded from available assets!\n';
        }
      }
    } else {
      // General recommendations
      response += '📋 Asset Status:\n';
      assetAllocations.forEach((allocation, i) => {
        const utilization = (allocation.totalAllocated / allocation.asset.currentValue) * 100;
        response += `\n${i + 1}. ${allocation.asset.name} (${allocation.asset.type})\n`;
        response += `   Value: ₹${allocation.asset.currentValue.toFixed(0)}\n`;
        response += `   Allocated: ₹${allocation.totalAllocated.toFixed(0)} (${utilization.toFixed(1)}%)\n`;
        response += `   Available: ₹${allocation.available.toFixed(0)}\n`;
        
        if (allocation.allocatedGoals.length > 0) {
          response += `   Linked Goals: ${allocation.allocatedGoals.map(g => g.name).join(', ')}\n`;
        }
      });

      // Unlinked goals
      const unlinkedGoals = goals.filter(g => !g.fundingSourceIds || g.fundingSourceIds.length === 0);
      if (unlinkedGoals.length > 0) {
        response += '\n\n🔗 Unlinked Goals:\n';
        unlinkedGoals.forEach((goal, i) => {
          response += `  ${i + 1}. ${goal.name}: ₹${goal.targetAmount.toFixed(0)}\n`;
        });
        response += '\n💡 Tip: Link these goals to assets for better planning!\n';
      }
    }

    return response;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Get net worth summary
 */
export async function getNetWorth(context: AgentContext): Promise<string> {
  try {
    const assets = context.profile.assets || [];
    const liabilities = context.profile.liabilities || [];

    const totalAssets = assets.reduce((sum, a) => sum + a.currentValue, 0);
    const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0);
    const netWorth = totalAssets - totalLiabilities;

    let summary = `💰 Net Worth Summary:

Total Assets: ₹${totalAssets.toFixed(0)} (${assets.length} items)
Total Liabilities: ₹${totalLiabilities.toFixed(0)} (${liabilities.length} items)
Net Worth: ₹${netWorth.toFixed(0)} ${netWorth >= 0 ? '✓' : '⚠️'}
`;

    if (assets.length > 0) {
      summary += `\nTop Assets:\n`;
      assets
        .sort((a, b) => b.currentValue - a.currentValue)
        .slice(0, 3)
        .forEach((a, i) => {
          summary += `${i + 1}. ${a.name} (${a.type}): ₹${a.currentValue.toFixed(0)}\n`;
        });
    }

    if (liabilities.length > 0) {
      summary += `\nTop Liabilities:\n`;
      liabilities
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 3)
        .forEach((l, i) => {
          summary += `${i + 1}. ${l.name} (${l.type}): ₹${l.amount.toFixed(0)}\n`;
        });
    }

    return summary;
  } catch (error) {
    return `Error getting net worth: ${error}`;
  }
}

/**
 * Tool: Get financial analysis
 */
export async function getFinancialAnalysis(context: AgentContext): Promise<string> {
  try {
    const analysis = financialAgent.analyzeFinancialProfile(context.profile);

    const summary = `📊 Health Score: ${analysis.insights.financialHealthScore}/100
💰 Income: ₹${analysis.incomePattern.totalIncome.toFixed(0)} | Savings: ${analysis.insights.savingsRate.toFixed(1)}%

Top Spending:
${analysis.spendingPatterns.slice(0, 3).map((p, i) => 
  `${i + 1}. ${p.category}: ₹${p.totalAmount.toFixed(0)} (${p.trend})`
).join('\n')}

${analysis.risks.length > 0 ? `⚠️ ${analysis.risks.length} risk(s): ${analysis.risks[0].message}` : '✓ No major risks'}`;

    return summary;
  } catch (error) {
    return `Error analyzing finances: ${error}`;
  }
}

/**
 * Tool: Get recommendations
 */
export async function getRecommendations(context: AgentContext): Promise<string> {
  try {
    const analysis = financialAgent.analyzeFinancialProfile(context.profile);

    if (analysis.recommendations.length === 0) {
      return 'Add more data for personalized advice.';
    }

    const summary = `Top Recommendations:

${analysis.recommendations.slice(0, 2).map((rec, i) => `
${i + 1}. ${rec.title} [${rec.priority}]
   ${rec.actionItems.slice(0, 3).map(item => `• ${item}`).join('\n   ')}
   Impact: ${rec.potentialImpact}
`).join('\n')}`;

    return summary;
  } catch (error) {
    return `Error getting recommendations: ${error}`;
  }
}

/**
 * Tool: Get spending summary
 */
export async function getSpendingSummary(
  context: AgentContext,
  params?: { category?: string }
): Promise<string> {
  try {
    const analysis = financialAgent.analyzeFinancialProfile(context.profile);

    if (params?.category) {
      const categoryPattern = analysis.spendingPatterns.find(
        p => p.category.toLowerCase() === params.category!.toLowerCase()
      );

      if (!categoryPattern) {
        return `No spending found in category: ${params.category}`;
      }

      return `${categoryPattern.category}: ₹${categoryPattern.totalAmount.toFixed(0)} (${categoryPattern.percentageOfIncome.toFixed(1)}% of income, ${categoryPattern.trend})`;
    }

    const totalExpenses = analysis.spendingPatterns.reduce((sum, p) => sum + p.totalAmount, 0);

    return `Total Spending: ₹${totalExpenses.toFixed(0)}

${analysis.spendingPatterns.slice(0, 5).map((p, i) => 
  `${i + 1}. ${p.category}: ₹${p.totalAmount.toFixed(0)} (${p.percentageOfIncome.toFixed(1)}%)`
).join('\n')}`;
  } catch (error) {
    return `Error getting spending summary: ${error}`;
  }
}

/**
 * Tool: Get income summary
 */
export async function getIncomeSummary(context: AgentContext): Promise<string> {
  try {
    const analysis = financialAgent.analyzeFinancialProfile(context.profile);

    return `Income: ₹${analysis.incomePattern.totalIncome.toFixed(0)} | Monthly Avg: ₹${analysis.incomePattern.averageMonthlyIncome.toFixed(0)}
Variability: ${analysis.incomePattern.variability.toFixed(1)}%

Streams:
${analysis.incomePattern.streams.map((s, i) => 
  `${i + 1}. ${s.source}: ${s.contribution.toFixed(0)}%`
).join('\n')}`;
  } catch (error) {
    return `Error getting income summary: ${error}`;
  }
}

/**
 * Tool: Get goals progress
 */
export async function getGoalsProgress(context: AgentContext): Promise<string> {
  try {
    if (context.profile.goals.length === 0) {
      return 'No goals set yet.';
    }

    return `Goals (${context.profile.goals.length}):

${context.profile.goals.map((goal, i) => {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  return `${i + 1}. ${goal.name} [ID: ${goal.id}]
   Progress: ${progress.toFixed(0)}% (₹${goal.currentAmount.toFixed(0)}/₹${goal.targetAmount.toFixed(0)})
   Priority: ${goal.priority} | Deadline: ${goal.deadline}`;
}).join('\n\n')}`;
  } catch (error) {
    return `Error getting goals: ${error}`;
  }
}

/**
 * Tool: Get recent transactions
 */
export async function getRecentTransactions(
  context: AgentContext,
  params?: { limit?: number; type?: 'income' | 'expense' }
): Promise<string> {
  try {
    let transactions = [...context.profile.transactions];

    if (params?.type) {
      transactions = transactions.filter(t => t.type === params.type);
    }

    transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const limit = params?.limit || 10;
    const recent = transactions.slice(0, limit);

    if (recent.length === 0) {
      return 'No transactions.';
    }

    return `Recent (${recent.length}):

${recent.map((t, i) => 
  `${i + 1}. ${t.category} ${t.type === 'income' ? '+' : '-'}₹${t.amount.toFixed(0)} (${t.date})`
).join('\n')}`;
  } catch (error) {
    return `Error getting transactions: ${error}`;
  }
}

/**
 * Tool: Update profile settings
 */
export async function updateProfileSettings(
  context: AgentContext,
  params: {
    employmentType?: 'full-time' | 'part-time' | 'gig-worker' | 'informal' | 'self-employed' | 'mixed';
    riskTolerance?: 'conservative' | 'moderate' | 'aggressive';
  }
): Promise<string> {
  try {
    const updatedProfile = {
      ...context.profile,
      ...(params.employmentType && { employmentType: params.employmentType }),
      ...(params.riskTolerance && { riskTolerance: params.riskTolerance }),
    };

    context.updateProfile(updatedProfile);

    return `✓ Profile updated: ${updatedProfile.employmentType}, ${updatedProfile.riskTolerance}`;
  } catch (error) {
    return `Error: ${error}`;
  }
}

/**
 * Tool: Get financial health tips
 */
export async function getFinancialHealthTips(context: AgentContext): Promise<string> {
  try {
    const analysis = financialAgent.analyzeFinancialProfile(context.profile);
    const score = analysis.insights.financialHealthScore;
    const savingsRate = analysis.insights.savingsRate;

    let tips = `💡 Score: ${score}/100 - `;

    if (score >= 80) {
      tips += 'Excellent! Focus on:\n• Increase investments\n• Optimize returns\n• Maintain emergency fund';
    } else if (score >= 60) {
      tips += 'Good! Next steps:\n• Boost savings to 20%+\n• Cut discretionary spending\n• Set clear goals';
    } else if (score >= 40) {
      tips += 'Needs work:\n• Build emergency fund\n• Reduce expenses\n• Track everything';
    } else {
      tips += 'Urgent action:\n• Stop overspending now\n• Budget essentials only\n• Find extra income';
    }

    if (savingsRate < 10) {
      tips += '\n\n💰 Low savings! Aim for 20%';
    }

    if (analysis.risks.length > 0) {
      tips += `\n⚠️ ${analysis.risks.length} risk(s) detected`;
    }

    return tips;
  } catch (error) {
    return `Error getting tips: ${error}`;
  }
}

/**
 * Export all tool definitions for the agent
 */
export const agentTools = {
  addTransaction: {
    name: 'add_transaction',
    description: 'Add a new income or expense transaction to the financial profile',
    parameters: {
      type: 'object',
      properties: {
        amount: { type: 'number', description: 'Transaction amount in rupees' },
        type: { type: 'string', enum: ['income', 'expense'], description: 'Transaction type' },
        category: { type: 'string', description: 'Category (e.g., Food, Housing, Salary, Freelance)' },
        description: { type: 'string', description: 'Optional description of the transaction' },
        date: { type: 'string', description: 'Date in YYYY-MM-DD format (optional, defaults to today)' },
        isRecurring: { type: 'boolean', description: 'Whether this is a recurring transaction' },
      },
      required: ['amount', 'type', 'category'],
    },
    function: addTransaction,
  },
  addIncomeStream: {
    name: 'add_income_stream',
    description: 'Add a new income source/stream with frequency and reliability information',
    parameters: {
      type: 'object',
      properties: {
        source: { type: 'string', description: 'Income source name (e.g., Main Job, Freelance, Uber)' },
        amount: { type: 'number', description: 'Income amount in rupees' },
        frequency: { 
          type: 'string', 
          enum: ['one-time', 'daily', 'weekly', 'bi-weekly', 'monthly', 'irregular'],
          description: 'How often this income occurs' 
        },
        reliability: { 
          type: 'string', 
          enum: ['consistent', 'variable', 'uncertain'],
          description: 'How reliable this income source is' 
        },
        date: { type: 'string', description: 'Date in YYYY-MM-DD format (optional)' },
      },
      required: ['source', 'amount', 'frequency', 'reliability'],
    },
    function: addIncomeStream,
  },
  addFinancialGoal: {
    name: 'add_financial_goal',
    description: 'Set a new financial goal with target amount and deadline. Can optionally link to assets as funding sources.',
    parameters: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Goal name (e.g., Emergency Fund, New Laptop)' },
        targetAmount: { type: 'number', description: 'Target amount to achieve in rupees' },
        currentAmount: { type: 'number', description: 'Current progress amount (optional)' },
        deadline: { type: 'string', description: 'Target date in YYYY-MM-DD format' },
        priority: { 
          type: 'string', 
          enum: ['high', 'medium', 'low'],
          description: 'Goal priority level' 
        },
        fundingSourceIds: { 
          type: 'array', 
          items: { type: 'string' },
          description: 'Array of asset IDs to link as funding sources (optional). Use get_net_worth to see available assets.' 
        },
        allocationStrategy: {
          type: 'string',
          enum: ['save-new', 'liquidate-asset', 'mixed'],
          description: 'How to fund the goal: save-new (future savings), liquidate-asset (sell assets), or mixed (combination)'
        },
      },
      required: ['name', 'targetAmount', 'deadline', 'priority'],
    },
    function: addFinancialGoal,
  },
  updateFinancialGoal: {
    name: 'update_financial_goal',
    description: 'Update an existing financial goal. Can update name, target amount, current progress, deadline, priority, or funding sources. First use get_goals_progress to find the goal ID.',
    parameters: {
      type: 'object',
      properties: {
        goalId: { type: 'string', description: 'ID of the goal to update (required)' },
        name: { type: 'string', description: 'New goal name (optional)' },
        targetAmount: { type: 'number', description: 'New target amount in rupees (optional)' },
        currentAmount: { type: 'number', description: 'Updated progress amount in rupees (optional)' },
        deadline: { type: 'string', description: 'New deadline in YYYY-MM-DD format (optional)' },
        priority: { 
          type: 'string', 
          enum: ['high', 'medium', 'low'],
          description: 'New priority level (optional)' 
        },
        fundingSourceIds: { 
          type: 'array', 
          items: { type: 'string' },
          description: 'Array of asset IDs to link as funding sources (optional). Use get_net_worth to see available assets.' 
        },
        allocationStrategy: {
          type: 'string',
          enum: ['save-new', 'liquidate-asset', 'mixed'],
          description: 'How to fund the goal (optional)'
        },
      },
      required: ['goalId'],
    },
    function: updateFinancialGoal,
  },
  deleteFinancialGoal: {
    name: 'delete_financial_goal',
    description: 'Delete a financial goal by ID. First use get_goals_progress to find the goal ID. Permanently removes the goal from the profile.',
    parameters: {
      type: 'object',
      properties: {
        goalId: { type: 'string', description: 'ID of the goal to delete (required)' },
      },
      required: ['goalId'],
    },
    function: deleteFinancialGoal,
  },
  linkAssetsToGoal: {
    name: 'link_assets_to_goal',
    description: 'Link one or more assets to a goal as funding sources. Validates funding sufficiency and shows allocation status. Use get_goals_progress to find goal IDs and get_net_worth to find asset IDs.',
    parameters: {
      type: 'object',
      properties: {
        goalId: { type: 'string', description: 'ID of the goal to link assets to' },
        assetIds: { 
          type: 'array', 
          items: { type: 'string' },
          description: 'Array of asset IDs to link as funding sources' 
        },
        allocationStrategy: {
          type: 'string',
          enum: ['save-new', 'liquidate-asset', 'mixed'],
          description: 'How to fund the goal: save-new, liquidate-asset, or mixed'
        },
      },
      required: ['goalId', 'assetIds', 'allocationStrategy'],
    },
    function: linkAssetsToGoal,
  },
  getAssetAllocationRecommendations: {
    name: 'get_asset_allocation_recommendations',
    description: 'Get recommendations for allocating assets to goals. Shows which assets are available, how much is already allocated, and suggests optimal asset-goal pairings. Can provide specific recommendations for a particular goal or general overview.',
    parameters: {
      type: 'object',
      properties: {
        goalId: { type: 'string', description: 'Optional: Get recommendations for a specific goal (use get_goals_progress to find goal ID)' },
      },
    },
    function: getAssetAllocationRecommendations,
  },
  getFinancialAnalysis: {
    name: 'get_financial_analysis',
    description: 'Get comprehensive financial analysis including health score, spending patterns, and risks',
    parameters: {
      type: 'object',
      properties: {},
    },
    function: getFinancialAnalysis,
  },
  getRecommendations: {
    name: 'get_recommendations',
    description: 'Get personalized AI recommendations for improving financial health',
    parameters: {
      type: 'object',
      properties: {},
    },
    function: getRecommendations,
  },
  getSpendingSummary: {
    name: 'get_spending_summary',
    description: 'Get spending summary overall or for a specific category',
    parameters: {
      type: 'object',
      properties: {
        category: { type: 'string', description: 'Optional category to filter by' },
      },
    },
    function: getSpendingSummary,
  },
  getIncomeSummary: {
    name: 'get_income_summary',
    description: 'Get income summary with all streams and variability information',
    parameters: {
      type: 'object',
      properties: {},
    },
    function: getIncomeSummary,
  },
  getGoalsProgress: {
    name: 'get_goals_progress',
    description: 'Get progress on all financial goals',
    parameters: {
      type: 'object',
      properties: {},
    },
    function: getGoalsProgress,
  },
  getRecentTransactions: {
    name: 'get_recent_transactions',
    description: 'Get recent transactions with optional filters',
    parameters: {
      type: 'object',
      properties: {
        limit: { type: 'number', description: 'Number of transactions to return (default 10)' },
        type: { type: 'string', enum: ['income', 'expense'], description: 'Filter by transaction type' },
      },
    },
    function: getRecentTransactions,
  },
  updateProfileSettings: {
    name: 'update_profile_settings',
    description: 'Update user profile settings like employment type and risk tolerance',
    parameters: {
      type: 'object',
      properties: {
        employmentType: { 
          type: 'string', 
          enum: ['full-time', 'part-time', 'gig-worker', 'informal', 'self-employed', 'mixed'],
          description: 'Employment type' 
        },
        riskTolerance: { 
          type: 'string', 
          enum: ['conservative', 'moderate', 'aggressive'],
          description: 'Investment risk tolerance' 
        },
      },
    },
    function: updateProfileSettings,
  },
  getFinancialHealthTips: {
    name: 'get_financial_health_tips',
    description: 'Get personalized tips to improve financial health based on current status',
    parameters: {
      type: 'object',
      properties: {},
    },
    function: getFinancialHealthTips,
  },
  addAsset: {
    name: 'add_asset',
    description: 'Add an asset to track wealth (stocks, real estate, gold, crypto, investments, etc.)',
    parameters: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Asset name (e.g., "Reliance Stock", "Mumbai Apartment")' },
        type: { 
          type: 'string', 
          enum: ['stocks', 'mutual-funds', 'real-estate', 'gold', 'crypto', 'fixed-deposit', 'ppf', 'bonds', 'other'],
          description: 'Type of asset' 
        },
        currentValue: { type: 'number', description: 'Current market value in rupees' },
        purchaseValue: { type: 'number', description: 'Original purchase value (optional)' },
        purchaseDate: { type: 'string', description: 'Purchase date in YYYY-MM-DD format (optional)' },
        notes: { type: 'string', description: 'Additional notes (optional)' },
      },
      required: ['name', 'type', 'currentValue'],
    },
    function: addAsset,
  },
  updateAsset: {
    name: 'update_asset',
    description: 'Update an existing asset. Use get_net_worth to find asset IDs.',
    parameters: {
      type: 'object',
      properties: {
        assetId: { type: 'string', description: 'ID of the asset to update' },
        name: { type: 'string', description: 'New asset name (optional)' },
        type: { 
          type: 'string', 
          enum: ['stocks', 'mutual-funds', 'real-estate', 'gold', 'crypto', 'fixed-deposit', 'ppf', 'bonds', 'other'],
          description: 'New asset type (optional)' 
        },
        currentValue: { type: 'number', description: 'Updated current value (optional)' },
        purchaseValue: { type: 'number', description: 'Updated purchase value (optional)' },
        purchaseDate: { type: 'string', description: 'Updated purchase date (optional)' },
        notes: { type: 'string', description: 'Updated notes (optional)' },
      },
      required: ['assetId'],
    },
    function: updateAsset,
  },
  deleteAsset: {
    name: 'delete_asset',
    description: 'Delete an asset by ID',
    parameters: {
      type: 'object',
      properties: {
        assetId: { type: 'string', description: 'ID of the asset to delete' },
      },
      required: ['assetId'],
    },
    function: deleteAsset,
  },
  addLiability: {
    name: 'add_liability',
    description: 'Add a liability (loan given to friends, loan taken, credit card, etc.)',
    parameters: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Liability name (e.g., "Loan to Raj", "Home Loan")' },
        type: { 
          type: 'string', 
          enum: ['loan-given', 'loan-taken', 'credit-card', 'personal-loan', 'home-loan', 'education-loan', 'other'],
          description: 'Type of liability' 
        },
        amount: { type: 'number', description: 'Amount in rupees' },
        interestRate: { type: 'number', description: 'Interest rate percentage (optional)' },
        dueDate: { type: 'string', description: 'Due date in YYYY-MM-DD format (optional)' },
        personName: { type: 'string', description: 'Person name for loans to/from friends (optional)' },
        notes: { type: 'string', description: 'Additional notes (optional)' },
      },
      required: ['name', 'type', 'amount'],
    },
    function: addLiability,
  },
  updateLiability: {
    name: 'update_liability',
    description: 'Update an existing liability. Use get_net_worth to find liability IDs.',
    parameters: {
      type: 'object',
      properties: {
        liabilityId: { type: 'string', description: 'ID of the liability to update' },
        name: { type: 'string', description: 'New liability name (optional)' },
        type: { 
          type: 'string', 
          enum: ['loan-given', 'loan-taken', 'credit-card', 'personal-loan', 'home-loan', 'education-loan', 'other'],
          description: 'New liability type (optional)' 
        },
        amount: { type: 'number', description: 'Updated amount (optional)' },
        interestRate: { type: 'number', description: 'Updated interest rate (optional)' },
        dueDate: { type: 'string', description: 'Updated due date (optional)' },
        personName: { type: 'string', description: 'Updated person name (optional)' },
        notes: { type: 'string', description: 'Updated notes (optional)' },
      },
      required: ['liabilityId'],
    },
    function: updateLiability,
  },
  deleteLiability: {
    name: 'delete_liability',
    description: 'Delete a liability by ID',
    parameters: {
      type: 'object',
      properties: {
        liabilityId: { type: 'string', description: 'ID of the liability to delete' },
      },
      required: ['liabilityId'],
    },
    function: deleteLiability,
  },
  getNetWorth: {
    name: 'get_net_worth',
    description: 'Get complete net worth summary including all assets and liabilities',
    parameters: {
      type: 'object',
      properties: {},
    },
    function: getNetWorth,
  },
};

