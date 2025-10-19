'use client';

import { useState } from 'react';
import { FinancialGoal, Asset } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Pencil, Trash2, Plus, X, Target, Calendar, Flag, Wallet, Link2 } from 'lucide-react';

interface GoalManagerProps {
  goals: FinancialGoal[];
  assets: Asset[];
  onAdd: (goal: FinancialGoal) => void;
  onUpdate: (goal: FinancialGoal) => void;
  onDelete: (goalId: string) => void;
}

interface GoalFormData {
  name: string;
  targetAmount: string;
  currentAmount: string;
  deadline: string;
  priority: 'high' | 'medium' | 'low';
  fundingSourceIds: string[];
  allocationStrategy: 'save-new' | 'liquidate-asset' | 'mixed';
}

export default function GoalManager({ goals, assets, onAdd, onUpdate, onDelete }: GoalManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingGoal, setEditingGoal] = useState<FinancialGoal | null>(null);
  const [formData, setFormData] = useState<GoalFormData>({
    name: '',
    targetAmount: '',
    currentAmount: '',
    deadline: '',
    priority: 'medium',
    fundingSourceIds: [],
    allocationStrategy: 'save-new',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      targetAmount: '',
      currentAmount: '',
      deadline: '',
      priority: 'medium',
      fundingSourceIds: [],
      allocationStrategy: 'save-new',
    });
  };

  // Calculate how much of an asset is already allocated to other goals
  const getAssetAllocation = (assetId: string, excludeGoalId?: string) => {
    return goals
      .filter(g => g.id !== excludeGoalId && g.fundingSourceIds?.includes(assetId))
      .reduce((sum, g) => {
        // For simplicity, split target amount equally among funding sources
        const sources = g.fundingSourceIds?.length || 1;
        return sum + (g.targetAmount / sources);
      }, 0);
  };

  // Get available amount from an asset
  const getAvailableFromAsset = (assetId: string, excludeGoalId?: string) => {
    const asset = assets.find(a => a.id === assetId);
    if (!asset) return 0;
    const allocated = getAssetAllocation(assetId, excludeGoalId);
    return Math.max(0, asset.currentValue - allocated);
  };

  // Check if goal can be funded from selected assets
  const canFundGoal = () => {
    if (formData.allocationStrategy === 'save-new') return true;
    
    const totalAvailable = formData.fundingSourceIds.reduce((sum, assetId) => {
      return sum + getAvailableFromAsset(assetId, editingGoal?.id);
    }, 0);
    
    const targetAmount = parseFloat(formData.targetAmount) || 0;
    return totalAvailable >= targetAmount;
  };

  const handleStartAdd = () => {
    resetForm();
    setIsAdding(true);
    setEditingGoal(null);
  };

  const handleStartEdit = (goal: FinancialGoal) => {
    setFormData({
      name: goal.name,
      targetAmount: goal.targetAmount.toString(),
      currentAmount: goal.currentAmount.toString(),
      deadline: goal.deadline,
      priority: goal.priority,
      fundingSourceIds: goal.fundingSourceIds || [],
      allocationStrategy: goal.allocationStrategy || 'save-new',
    });
    setEditingGoal(goal);
    setIsAdding(false);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingGoal(null);
    resetForm();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.targetAmount || !formData.deadline) return;

    const goalData = {
      name: formData.name,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount) || 0,
      deadline: formData.deadline,
      priority: formData.priority,
      fundingSourceIds: formData.fundingSourceIds.length > 0 ? formData.fundingSourceIds : undefined,
      allocationStrategy: formData.allocationStrategy,
    };

    if (editingGoal) {
      onUpdate({ ...editingGoal, ...goalData });
    } else {
      onAdd({ id: '', ...goalData } as FinancialGoal);
    }

    handleCancel();
  };

  const toggleAssetSelection = (assetId: string) => {
    setFormData(prev => ({
      ...prev,
      fundingSourceIds: prev.fundingSourceIds.includes(assetId)
        ? prev.fundingSourceIds.filter(id => id !== assetId)
        : [...prev.fundingSourceIds, assetId]
    }));
  };

  const handleDelete = (goalId: string, goalName: string) => {
    if (confirm(`Are you sure you want to delete the goal "${goalName}"?`)) {
      onDelete(goalId);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityGradient = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'from-red-500 to-pink-600';
      case 'medium':
        return 'from-yellow-500 to-orange-600';
      case 'low':
        return 'from-blue-500 to-indigo-600';
      default:
        return 'from-gray-500 to-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Target className="w-7 h-7 text-violet-600" />
          Financial Goals
        </h2>
        {!isAdding && !editingGoal && (
          <button
            onClick={handleStartAdd}
            className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
          >
            <Plus className="w-5 h-5" />
            Add Goal
          </button>
        )}
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingGoal) && (
        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-violet-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-slate-800">
              {editingGoal ? 'Edit Goal' : 'Add New Goal'}
            </h3>
            <button
              onClick={handleCancel}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Goal Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Emergency Fund, New Laptop"
                required
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Target Amount (₹) *
                </label>
                <input
                  type="number"
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                  placeholder="0.00"
                  step="0.01"
                  required
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Current Amount (₹)
                </label>
                <input
                  type="number"
                  value={formData.currentAmount}
                  onChange={(e) => setFormData({ ...formData, currentAmount: e.target.value })}
                  placeholder="0.00"
                  step="0.01"
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Deadline *
                </label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  required
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            {/* Funding Strategy Section */}
            <div className="border-t-2 border-slate-200 pt-4 mt-4">
              <h4 className="text-md font-bold text-slate-800 mb-3 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-violet-600" />
                Funding Strategy
              </h4>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  How will you fund this goal?
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer hover:bg-slate-50 transition-all">
                    <input
                      type="radio"
                      name="strategy"
                      value="save-new"
                      checked={formData.allocationStrategy === 'save-new'}
                      onChange={(e) => setFormData({ ...formData, allocationStrategy: e.target.value as any, fundingSourceIds: [] })}
                      className="w-4 h-4"
                    />
                    <div>
                      <div className="font-semibold text-slate-800">Save New Money</div>
                      <div className="text-xs text-slate-600">Fund from future income/savings</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer hover:bg-slate-50 transition-all">
                    <input
                      type="radio"
                      name="strategy"
                      value="liquidate-asset"
                      checked={formData.allocationStrategy === 'liquidate-asset'}
                      onChange={(e) => setFormData({ ...formData, allocationStrategy: e.target.value as any })}
                      className="w-4 h-4"
                    />
                    <div>
                      <div className="font-semibold text-slate-800">Liquidate Asset</div>
                      <div className="text-xs text-slate-600">Sell existing investments to fund</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer hover:bg-slate-50 transition-all">
                    <input
                      type="radio"
                      name="strategy"
                      value="mixed"
                      checked={formData.allocationStrategy === 'mixed'}
                      onChange={(e) => setFormData({ ...formData, allocationStrategy: e.target.value as any })}
                      className="w-4 h-4"
                    />
                    <div>
                      <div className="font-semibold text-slate-800">Mixed Approach</div>
                      <div className="text-xs text-slate-600">Combination of both strategies</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Asset Selection - Only show if not save-new */}
              {formData.allocationStrategy !== 'save-new' && assets.length > 0 && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Select Funding Source(s):
                  </label>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {assets.map(asset => {
                      const available = getAvailableFromAsset(asset.id, editingGoal?.id);
                      const allocated = getAssetAllocation(asset.id, editingGoal?.id);
                      const isSelected = formData.fundingSourceIds.includes(asset.id);
                      
                      return (
                        <label
                          key={asset.id}
                          className={`flex items-center justify-between p-3 border-2 rounded-lg cursor-pointer hover:bg-slate-50 transition-all ${
                            isSelected ? 'border-violet-500 bg-violet-50' : 'border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleAssetSelection(asset.id)}
                              className="w-4 h-4"
                            />
                            <div>
                              <div className="font-semibold text-slate-800">{asset.name}</div>
                              <div className="text-xs text-slate-600">
                                Available: {formatCurrency(available)}
                                {allocated > 0 && ` (${formatCurrency(allocated)} allocated)`}
                              </div>
                            </div>
                          </div>
                          <div className="text-sm font-semibold text-slate-700">
                            {formatCurrency(asset.currentValue)}
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  {/* Funding Status */}
                  {formData.fundingSourceIds.length > 0 && formData.targetAmount && (
                    <div className={`mt-3 p-3 rounded-lg ${canFundGoal() ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}>
                      <div className="flex items-center gap-2">
                        {canFundGoal() ? (
                          <>
                            <span className="text-green-700 font-semibold">✓ Fully Funded!</span>
                            <span className="text-sm text-green-600">
                              You have enough to achieve this goal
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-orange-700 font-semibold">⚠ Insufficient Funds</span>
                            <span className="text-sm text-orange-600">
                              Selected assets don't cover the target amount
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {formData.allocationStrategy !== 'save-new' && assets.length === 0 && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700">
                  💡 Add assets to your wealth tracker to link them to goals
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 text-white py-3 px-4 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
              >
                {editingGoal ? 'Update Goal' : 'Add Goal'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-all font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Goals List */}
      {goals.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-lg border border-slate-200 text-center">
          <Target className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-700 mb-2">No Goals Yet</h3>
          <p className="text-slate-500 mb-6">Start setting financial goals to track your progress</p>
          {!isAdding && (
            <button
              onClick={handleStartAdd}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
            >
              <Plus className="w-5 h-5" />
              Add Your First Goal
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((goal) => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100;
            const daysRemaining = Math.ceil(
              (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
            );
            const isOverdue = daysRemaining < 0;

            return (
              <div
                key={goal.id}
                className="bg-white rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Priority Banner */}
                <div className={`h-2 bg-gradient-to-r ${getPriorityGradient(goal.priority)}`} />

                <div className="p-6">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-slate-800 flex-1 pr-2">
                      {goal.name}
                    </h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-lg border font-semibold ${getPriorityColor(
                        goal.priority
                      )}`}
                    >
                      {goal.priority.toUpperCase()}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-semibold text-slate-700">
                        {formatCurrency(goal.currentAmount)}
                      </span>
                      <span className="text-slate-500">{formatCurrency(goal.targetAmount)}</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-3 rounded-full bg-gradient-to-r ${getPriorityGradient(
                          goal.priority
                        )} transition-all duration-500`}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <div className="text-center mt-2">
                      <span className="text-lg font-bold text-slate-800">
                        {progress.toFixed(1)}%
                      </span>
                      <span className="text-sm text-slate-500"> complete</span>
                    </div>
                  </div>

                  {/* Deadline Info */}
                  <div className="flex items-center gap-2 mb-4 text-sm">
                    <Calendar className="w-4 h-4 text-slate-500" />
                    <span className={isOverdue ? 'text-red-600 font-semibold' : 'text-slate-600'}>
                      {isOverdue
                        ? `Overdue by ${Math.abs(daysRemaining)} days`
                        : `${daysRemaining} days remaining`}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mb-4">
                    Deadline: {formatDate(goal.deadline)}
                  </div>

                  {/* Funding Source Info */}
                  {goal.fundingSourceIds && goal.fundingSourceIds.length > 0 && (
                    <div className="mb-4 p-3 bg-violet-50 border border-violet-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Link2 className="w-4 h-4 text-violet-600" />
                        <span className="text-xs font-semibold text-violet-800">
                          Funding Strategy: {goal.allocationStrategy === 'save-new' ? 'Save New Money' : 
                            goal.allocationStrategy === 'liquidate-asset' ? 'Liquidate Assets' : 'Mixed Approach'}
                        </span>
                      </div>
                      <div className="text-xs text-violet-700">
                        <div className="font-semibold mb-1">Linked Assets:</div>
                        {goal.fundingSourceIds.map(assetId => {
                          const asset = assets.find(a => a.id === assetId);
                          return asset ? (
                            <div key={assetId} className="flex justify-between items-center py-1">
                              <span>• {asset.name}</span>
                              <span className="font-semibold">{formatCurrency(asset.currentValue)}</span>
                            </div>
                          ) : null;
                        })}
                        <div className="mt-2 pt-2 border-t border-violet-300 flex justify-between font-semibold">
                          <span>Total Available:</span>
                          <span>
                            {formatCurrency(
                              goal.fundingSourceIds.reduce((sum, id) => 
                                sum + (assets.find(a => a.id === id)?.currentValue || 0), 0
                              )
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-4 border-t border-slate-200">
                    <button
                      onClick={() => handleStartEdit(goal)}
                      className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-lg transition-all font-medium text-sm"
                    >
                      <Pencil className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(goal.id, goal.name)}
                      className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 py-2 px-3 rounded-lg transition-all font-medium text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

