'use client';

import { FinancialGoal, Asset } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Target, Calendar, TrendingUp, Link2, AlertCircle, CheckCircle } from 'lucide-react';

interface GoalsFundingProgressProps {
  goals: FinancialGoal[];
  assets: Asset[];
}

export default function GoalsFundingProgress({ goals, assets }: GoalsFundingProgressProps) {
  if (goals.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 text-center">
        <Target className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-slate-700 mb-2">No Goals Set</h3>
        <p className="text-slate-500 text-sm">Create financial goals to track your progress</p>
      </div>
    );
  }

  // Calculate funding info for each goal
  const goalsWithFunding = goals.map(goal => {
    const progress = (goal.currentAmount / goal.targetAmount) * 100;
    const daysRemaining = Math.ceil(
      (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    const isOverdue = daysRemaining < 0;
    
    let linkedAssets: Asset[] = [];
    let totalLinkedValue = 0;
    let fundingStatus: 'fully-funded' | 'partially-funded' | 'unfunded' = 'unfunded';

    if (goal.fundingSourceIds && goal.fundingSourceIds.length > 0) {
      linkedAssets = goal.fundingSourceIds
        .map(id => assets.find(a => a.id === id))
        .filter(a => a !== undefined) as Asset[];
      
      totalLinkedValue = linkedAssets.reduce((sum, a) => sum + a.currentValue, 0);
      
      if (totalLinkedValue >= goal.targetAmount) {
        fundingStatus = 'fully-funded';
      } else if (totalLinkedValue > 0) {
        fundingStatus = 'partially-funded';
      }
    }

    return {
      ...goal,
      progress,
      daysRemaining,
      isOverdue,
      linkedAssets,
      totalLinkedValue,
      fundingStatus,
    };
  });

  // Sort by priority and deadline
  const sortedGoals = [...goalsWithFunding].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    if (a.priority !== b.priority) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-50 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getPriorityGradient = (priority: string) => {
    switch (priority) {
      case 'high': return 'from-red-500 to-pink-500';
      case 'medium': return 'from-yellow-500 to-orange-500';
      case 'low': return 'from-blue-500 to-cyan-500';
      default: return 'from-slate-500 to-slate-600';
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Target className="w-6 h-6 text-violet-600" />
          Financial Goals & Funding
        </h3>
        <div className="text-sm text-slate-600">
          {goals.length} {goals.length === 1 ? 'Goal' : 'Goals'}
        </div>
      </div>

      <div className="space-y-4">
        {sortedGoals.map((goal) => (
          <div
            key={goal.id}
            className="border-2 border-slate-200 rounded-xl p-4 hover:border-violet-300 hover:shadow-md transition-all"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="text-lg font-bold text-slate-800 mb-1">{goal.name}</h4>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Calendar className="w-4 h-4" />
                  <span className={goal.isOverdue ? 'text-red-600 font-semibold' : ''}>
                    {goal.isOverdue
                      ? `Overdue by ${Math.abs(goal.daysRemaining)} days`
                      : `${goal.daysRemaining} days remaining`}
                  </span>
                </div>
              </div>
              <span
                className={`text-xs px-3 py-1 rounded-full border font-semibold ${getPriorityColor(
                  goal.priority
                )}`}
              >
                {goal.priority.toUpperCase()}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-slate-700">
                  {formatCurrency(goal.currentAmount)}
                </span>
                <span className="text-slate-500">{formatCurrency(goal.targetAmount)}</span>
              </div>
              <div className="relative">
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 rounded-full bg-gradient-to-r ${getPriorityGradient(
                      goal.priority
                    )} transition-all duration-500`}
                    style={{ width: `${Math.min(goal.progress, 100)}%` }}
                  />
                </div>
                <div className="absolute -top-1 -bottom-1 left-0 right-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-800 bg-white/90 px-2 py-0.5 rounded-full shadow-sm">
                    {goal.progress.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Funding Status */}
            {goal.fundingSourceIds && goal.fundingSourceIds.length > 0 ? (
              <div className="mt-3 p-3 bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Link2 className="w-4 h-4 text-violet-600" />
                    <span className="text-sm font-semibold text-violet-800">
                      {goal.allocationStrategy === 'save-new'
                        ? 'Save New Money'
                        : goal.allocationStrategy === 'liquidate-asset'
                        ? 'Liquidate Assets'
                        : 'Mixed Strategy'}
                    </span>
                  </div>
                  {goal.fundingStatus === 'fully-funded' ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs font-semibold">Fully Funded</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-orange-600">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-xs font-semibold">
                        {((goal.totalLinkedValue / goal.targetAmount) * 100).toFixed(0)}% Funded
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-xs text-violet-700">
                  <div className="font-semibold mb-1">Linked Assets ({goal.linkedAssets.length}):</div>
                  <div className="space-y-1">
                    {goal.linkedAssets.map((asset, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="flex items-center gap-1">
                          <span className="text-violet-600">•</span>
                          {asset.name}
                          <span className="text-violet-500">({asset.type})</span>
                        </span>
                        <span className="font-semibold">{formatCurrency(asset.currentValue)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-violet-300 flex justify-between font-bold">
                    <span>Total Available:</span>
                    <span>{formatCurrency(goal.totalLinkedValue)}</span>
                  </div>
                  {goal.totalLinkedValue < goal.targetAmount && (
                    <div className="mt-1 flex justify-between text-orange-600 font-semibold">
                      <span>Shortfall:</span>
                      <span>{formatCurrency(goal.targetAmount - goal.totalLinkedValue)}</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 text-sm text-blue-700">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-semibold">No linked assets</span>
                  <span>• Funding from new savings</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t-2 border-slate-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-violet-50 rounded-lg">
            <div className="text-sm text-violet-600 font-semibold mb-1">Goals with Funding</div>
            <div className="text-2xl font-bold text-violet-800">
              {goalsWithFunding.filter(g => g.fundingSourceIds && g.fundingSourceIds.length > 0).length}
              <span className="text-sm text-violet-600">/{goals.length}</span>
            </div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-sm text-green-600 font-semibold mb-1">Fully Funded</div>
            <div className="text-2xl font-bold text-green-800">
              {goalsWithFunding.filter(g => g.fundingStatus === 'fully-funded').length}
              <span className="text-sm text-green-600">/{goals.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


