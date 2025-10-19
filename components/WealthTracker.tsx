'use client';

import { useState } from 'react';
import { Asset, Liability } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp, TrendingDown, Plus, X, Pencil, Trash2, DollarSign, Wallet, Building2, Coins } from 'lucide-react';

interface WealthTrackerProps {
  assets: Asset[];
  liabilities: Liability[];
  onAddAsset: (asset: Asset) => void;
  onUpdateAsset: (asset: Asset) => void;
  onDeleteAsset: (assetId: string) => void;
  onAddLiability: (liability: Liability) => void;
  onUpdateLiability: (liability: Liability) => void;
  onDeleteLiability: (liabilityId: string) => void;
}

type TabType = 'assets' | 'liabilities' | 'net-worth';

export default function WealthTracker({
  assets,
  liabilities,
  onAddAsset,
  onUpdateAsset,
  onDeleteAsset,
  onAddLiability,
  onUpdateLiability,
  onDeleteLiability,
}: WealthTrackerProps) {
  const [activeTab, setActiveTab] = useState<TabType>('net-worth');
  const [isAddingAsset, setIsAddingAsset] = useState(false);
  const [isAddingLiability, setIsAddingLiability] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [editingLiability, setEditingLiability] = useState<Liability | null>(null);

  const [assetForm, setAssetForm] = useState({
    name: '',
    type: 'stocks' as Asset['type'],
    currentValue: '',
    purchaseValue: '',
    purchaseDate: '',
    notes: '',
  });

  const [liabilityForm, setLiabilityForm] = useState({
    name: '',
    type: 'loan-given' as Liability['type'],
    amount: '',
    interestRate: '',
    dueDate: '',
    personName: '',
    notes: '',
  });

  // Calculate totals
  const totalAssets = assets.reduce((sum, a) => sum + a.currentValue, 0);
  const totalLiabilities = liabilities.reduce((sum, l) => sum + l.amount, 0);
  const netWorth = totalAssets - totalLiabilities;

  // Asset Functions
  const resetAssetForm = () => {
    setAssetForm({
      name: '',
      type: 'stocks',
      currentValue: '',
      purchaseValue: '',
      purchaseDate: '',
      notes: '',
    });
  };

  const handleStartAddAsset = () => {
    resetAssetForm();
    setIsAddingAsset(true);
    setEditingAsset(null);
  };

  const handleStartEditAsset = (asset: Asset) => {
    setAssetForm({
      name: asset.name,
      type: asset.type,
      currentValue: asset.currentValue.toString(),
      purchaseValue: asset.purchaseValue?.toString() || '',
      purchaseDate: asset.purchaseDate || '',
      notes: asset.notes || '',
    });
    setEditingAsset(asset);
    setIsAddingAsset(false);
  };

  const handleSubmitAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetForm.name || !assetForm.currentValue) return;

    const assetData: Omit<Asset, 'id'> = {
      name: assetForm.name,
      type: assetForm.type,
      currentValue: parseFloat(assetForm.currentValue),
      purchaseValue: assetForm.purchaseValue ? parseFloat(assetForm.purchaseValue) : undefined,
      purchaseDate: assetForm.purchaseDate || undefined,
      notes: assetForm.notes || undefined,
    };

    if (editingAsset) {
      onUpdateAsset({ ...editingAsset, ...assetData });
    } else {
      onAddAsset({ id: `asset_${Date.now()}`, ...assetData });
    }

    setIsAddingAsset(false);
    setEditingAsset(null);
    resetAssetForm();
  };

  // Liability Functions
  const resetLiabilityForm = () => {
    setLiabilityForm({
      name: '',
      type: 'loan-given',
      amount: '',
      interestRate: '',
      dueDate: '',
      personName: '',
      notes: '',
    });
  };

  const handleStartAddLiability = () => {
    resetLiabilityForm();
    setIsAddingLiability(true);
    setEditingLiability(null);
  };

  const handleStartEditLiability = (liability: Liability) => {
    setLiabilityForm({
      name: liability.name,
      type: liability.type,
      amount: liability.amount.toString(),
      interestRate: liability.interestRate?.toString() || '',
      dueDate: liability.dueDate || '',
      personName: liability.personName || '',
      notes: liability.notes || '',
    });
    setEditingLiability(liability);
    setIsAddingLiability(false);
  };

  const handleSubmitLiability = (e: React.FormEvent) => {
    e.preventDefault();
    if (!liabilityForm.name || !liabilityForm.amount) return;

    const liabilityData: Omit<Liability, 'id'> = {
      name: liabilityForm.name,
      type: liabilityForm.type,
      amount: parseFloat(liabilityForm.amount),
      interestRate: liabilityForm.interestRate ? parseFloat(liabilityForm.interestRate) : undefined,
      dueDate: liabilityForm.dueDate || undefined,
      personName: liabilityForm.personName || undefined,
      notes: liabilityForm.notes || undefined,
    };

    if (editingLiability) {
      onUpdateLiability({ ...editingLiability, ...liabilityData });
    } else {
      onAddLiability({ id: `liability_${Date.now()}`, ...liabilityData });
    }

    setIsAddingLiability(false);
    setEditingLiability(null);
    resetLiabilityForm();
  };

  const getAssetIcon = (type: string) => {
    switch (type) {
      case 'stocks':
      case 'mutual-funds':
        return <TrendingUp className="w-5 h-5" />;
      case 'real-estate':
        return <Building2 className="w-5 h-5" />;
      case 'gold':
      case 'crypto':
        return <Coins className="w-5 h-5" />;
      default:
        return <Wallet className="w-5 h-5" />;
    }
  };

  const getAssetColor = (type: string) => {
    switch (type) {
      case 'stocks':
      case 'mutual-funds':
        return 'from-green-500 to-emerald-600';
      case 'real-estate':
        return 'from-blue-500 to-indigo-600';
      case 'gold':
        return 'from-yellow-500 to-orange-600';
      case 'crypto':
        return 'from-purple-500 to-pink-600';
      default:
        return 'from-gray-500 to-slate-600';
    }
  };

  const getLiabilityColor = (type: string) => {
    switch (type) {
      case 'loan-given':
        return 'from-green-500 to-emerald-600'; // Money owed to you (positive)
      case 'loan-taken':
      case 'personal-loan':
        return 'from-red-500 to-rose-600';
      case 'credit-card':
        return 'from-orange-500 to-red-600';
      case 'home-loan':
      case 'education-loan':
        return 'from-blue-500 to-indigo-600';
      default:
        return 'from-gray-500 to-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Tabs */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2 mb-4">
            <Wallet className="w-7 h-7 text-violet-600" />
            Wealth Tracker
          </h2>
          
          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('net-worth')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                activeTab === 'net-worth'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Net Worth
            </button>
            <button
              onClick={() => setActiveTab('assets')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                activeTab === 'assets'
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Assets ({assets.length})
            </button>
            <button
              onClick={() => setActiveTab('liabilities')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                activeTab === 'liabilities'
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Liabilities ({liabilities.length})
            </button>
          </div>
        </div>

        {/* Net Worth Tab */}
        {activeTab === 'net-worth' && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Total Assets */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  <h3 className="text-sm font-semibold text-green-800">Total Assets</h3>
                </div>
                <p className="text-3xl font-bold text-green-700">{formatCurrency(totalAssets)}</p>
                <p className="text-sm text-green-600 mt-1">{assets.length} items</p>
              </div>

              {/* Total Liabilities */}
              <div className="bg-gradient-to-br from-red-50 to-rose-50 p-6 rounded-xl border-2 border-red-200">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingDown className="w-6 h-6 text-red-600" />
                  <h3 className="text-sm font-semibold text-red-800">Total Liabilities</h3>
                </div>
                <p className="text-3xl font-bold text-red-700">{formatCurrency(totalLiabilities)}</p>
                <p className="text-sm text-red-600 mt-1">{liabilities.length} items</p>
              </div>

              {/* Net Worth */}
              <div className={`bg-gradient-to-br p-6 rounded-xl border-2 ${
                netWorth >= 0
                  ? 'from-violet-50 to-purple-50 border-violet-200'
                  : 'from-orange-50 to-red-50 border-orange-200'
              }`}>
                <div className="flex items-center gap-3 mb-2">
                  <DollarSign className={`w-6 h-6 ${netWorth >= 0 ? 'text-violet-600' : 'text-orange-600'}`} />
                  <h3 className={`text-sm font-semibold ${netWorth >= 0 ? 'text-violet-800' : 'text-orange-800'}`}>
                    Net Worth
                  </h3>
                </div>
                <p className={`text-3xl font-bold ${netWorth >= 0 ? 'text-violet-700' : 'text-orange-700'}`}>
                  {formatCurrency(Math.abs(netWorth))}
                </p>
                <p className={`text-sm mt-1 ${netWorth >= 0 ? 'text-violet-600' : 'text-orange-600'}`}>
                  {netWorth >= 0 ? 'Positive' : 'Negative'} Position
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  setActiveTab('assets');
                  handleStartAddAsset();
                }}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Asset
              </button>
              <button
                onClick={() => {
                  setActiveTab('liabilities');
                  handleStartAddLiability();
                }}
                className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 text-white py-3 px-4 rounded-xl hover:shadow-lg transition-all font-semibold flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Liability
              </button>
            </div>
          </div>
        )}

        {/* Assets Tab */}
        {activeTab === 'assets' && (
          <div className="p-6">
            {!isAddingAsset && !editingAsset && (
              <button
                onClick={handleStartAddAsset}
                className="mb-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 px-4 rounded-xl hover:shadow-lg transition-all font-semibold flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Asset
              </button>
            )}

            {/* Add/Edit Form */}
            {(isAddingAsset || editingAsset) && (
              <form onSubmit={handleSubmitAsset} className="bg-slate-50 p-6 rounded-xl border-2 border-green-200 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-slate-800">
                    {editingAsset ? 'Edit Asset' : 'Add New Asset'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingAsset(false);
                      setEditingAsset(null);
                      resetAssetForm();
                    }}
                    className="text-slate-500 hover:text-slate-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Asset Name *</label>
                    <input
                      type="text"
                      value={assetForm.name}
                      onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })}
                      placeholder="e.g., Reliance Stock, Mumbai Apartment"
                      required
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Type *</label>
                    <select
                      value={assetForm.type}
                      onChange={(e) => setAssetForm({ ...assetForm, type: e.target.value as Asset['type'] })}
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="stocks">Stocks</option>
                      <option value="mutual-funds">Mutual Funds</option>
                      <option value="real-estate">Real Estate</option>
                      <option value="gold">Gold</option>
                      <option value="crypto">Cryptocurrency</option>
                      <option value="fixed-deposit">Fixed Deposit</option>
                      <option value="ppf">PPF</option>
                      <option value="bonds">Bonds</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Current Value (₹) *</label>
                    <input
                      type="number"
                      value={assetForm.currentValue}
                      onChange={(e) => setAssetForm({ ...assetForm, currentValue: e.target.value })}
                      placeholder="0.00"
                      step="0.01"
                      required
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Purchase Value (₹)</label>
                    <input
                      type="number"
                      value={assetForm.purchaseValue}
                      onChange={(e) => setAssetForm({ ...assetForm, purchaseValue: e.target.value })}
                      placeholder="0.00"
                      step="0.01"
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Purchase Date</label>
                    <input
                      type="date"
                      value={assetForm.purchaseDate}
                      onChange={(e) => setAssetForm({ ...assetForm, purchaseDate: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Notes</label>
                    <textarea
                      value={assetForm.notes}
                      onChange={(e) => setAssetForm({ ...assetForm, notes: e.target.value })}
                      placeholder="Additional details..."
                      rows={2}
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all font-semibold"
                  >
                    {editingAsset ? 'Update Asset' : 'Add Asset'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingAsset(false);
                      setEditingAsset(null);
                      resetAssetForm();
                    }}
                    className="px-6 py-2 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-all font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Assets List */}
            {assets.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <Wallet className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                <p className="text-lg font-semibold">No assets tracked yet</p>
                <p className="text-sm">Add your first asset to start tracking your wealth</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {assets.map((asset) => {
                  const gain = asset.purchaseValue
                    ? asset.currentValue - asset.purchaseValue
                    : null;
                  const gainPercent = gain && asset.purchaseValue
                    ? (gain / asset.purchaseValue) * 100
                    : null;

                  return (
                    <div
                      key={asset.id}
                      className="bg-white rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-all overflow-hidden"
                    >
                      <div className={`h-2 bg-gradient-to-r ${getAssetColor(asset.type)}`} />
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-lg bg-gradient-to-r ${getAssetColor(asset.type)} text-white`}>
                              {getAssetIcon(asset.type)}
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-800">{asset.name}</h4>
                              <p className="text-xs text-slate-500 capitalize">{asset.type.replace('-', ' ')}</p>
                            </div>
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-2xl font-bold text-slate-800">{formatCurrency(asset.currentValue)}</p>
                          {gain !== null && (
                            <p className={`text-sm font-semibold ${gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {gain >= 0 ? '+' : ''}{formatCurrency(gain)} ({gainPercent?.toFixed(1)}%)
                            </p>
                          )}
                        </div>

                        {asset.notes && (
                          <p className="text-xs text-slate-600 mb-3 line-clamp-2">{asset.notes}</p>
                        )}

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleStartEditAsset(asset)}
                            className="flex-1 flex items-center justify-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-lg transition-all text-sm font-medium"
                          >
                            <Pencil className="w-4 h-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete ${asset.name}?`)) onDeleteAsset(asset.id);
                            }}
                            className="flex-1 flex items-center justify-center gap-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 px-3 rounded-lg transition-all text-sm font-medium"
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
        )}

        {/* Liabilities Tab - Similar structure to Assets */}
        {activeTab === 'liabilities' && (
          <div className="p-6">
            {!isAddingLiability && !editingLiability && (
              <button
                onClick={handleStartAddLiability}
                className="mb-4 bg-gradient-to-r from-red-600 to-rose-600 text-white py-2 px-4 rounded-xl hover:shadow-lg transition-all font-semibold flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Liability
              </button>
            )}

            {/* Add/Edit Form */}
            {(isAddingLiability || editingLiability) && (
              <form onSubmit={handleSubmitLiability} className="bg-slate-50 p-6 rounded-xl border-2 border-red-200 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-slate-800">
                    {editingLiability ? 'Edit Liability' : 'Add New Liability'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingLiability(false);
                      setEditingLiability(null);
                      resetLiabilityForm();
                    }}
                    className="text-slate-500 hover:text-slate-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Name *</label>
                    <input
                      type="text"
                      value={liabilityForm.name}
                      onChange={(e) => setLiabilityForm({ ...liabilityForm, name: e.target.value })}
                      placeholder="e.g., Loan to Raj, Home Loan"
                      required
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Type *</label>
                    <select
                      value={liabilityForm.type}
                      onChange={(e) => setLiabilityForm({ ...liabilityForm, type: e.target.value as Liability['type'] })}
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      <option value="loan-given">Loan Given (Money Owed to You)</option>
                      <option value="loan-taken">Loan Taken (You Owe)</option>
                      <option value="credit-card">Credit Card</option>
                      <option value="personal-loan">Personal Loan</option>
                      <option value="home-loan">Home Loan</option>
                      <option value="education-loan">Education Loan</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Amount (₹) *</label>
                    <input
                      type="number"
                      value={liabilityForm.amount}
                      onChange={(e) => setLiabilityForm({ ...liabilityForm, amount: e.target.value })}
                      placeholder="0.00"
                      step="0.01"
                      required
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Interest Rate (%)</label>
                    <input
                      type="number"
                      value={liabilityForm.interestRate}
                      onChange={(e) => setLiabilityForm({ ...liabilityForm, interestRate: e.target.value })}
                      placeholder="0.00"
                      step="0.01"
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Person Name</label>
                    <input
                      type="text"
                      value={liabilityForm.personName}
                      onChange={(e) => setLiabilityForm({ ...liabilityForm, personName: e.target.value })}
                      placeholder="e.g., Raj Kumar"
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Due Date</label>
                    <input
                      type="date"
                      value={liabilityForm.dueDate}
                      onChange={(e) => setLiabilityForm({ ...liabilityForm, dueDate: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Notes</label>
                    <textarea
                      value={liabilityForm.notes}
                      onChange={(e) => setLiabilityForm({ ...liabilityForm, notes: e.target.value })}
                      placeholder="Additional details..."
                      rows={2}
                      className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all font-semibold"
                  >
                    {editingLiability ? 'Update Liability' : 'Add Liability'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingLiability(false);
                      setEditingLiability(null);
                      resetLiabilityForm();
                    }}
                    className="px-6 py-2 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-all font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Liabilities List */}
            {liabilities.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <TrendingDown className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                <p className="text-lg font-semibold">No liabilities tracked yet</p>
                <p className="text-sm">Add loans or debts to get a complete financial picture</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {liabilities.map((liability) => (
                  <div
                    key={liability.id}
                    className="bg-white rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-all overflow-hidden"
                  >
                    <div className={`h-2 bg-gradient-to-r ${getLiabilityColor(liability.type)}`} />
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-bold text-slate-800">{liability.name}</h4>
                          <p className="text-xs text-slate-500 capitalize">{liability.type.replace('-', ' ')}</p>
                          {liability.personName && (
                            <p className="text-xs text-slate-600 mt-1">👤 {liability.personName}</p>
                          )}
                        </div>
                      </div>

                      <div className="mb-3">
                        <p className="text-2xl font-bold text-slate-800">{formatCurrency(liability.amount)}</p>
                        {liability.interestRate && (
                          <p className="text-sm text-orange-600 font-semibold">
                            {liability.interestRate}% interest
                          </p>
                        )}
                        {liability.dueDate && (
                          <p className="text-xs text-slate-600 mt-1">Due: {liability.dueDate}</p>
                        )}
                      </div>

                      {liability.notes && (
                        <p className="text-xs text-slate-600 mb-3 line-clamp-2">{liability.notes}</p>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleStartEditLiability(liability)}
                          className="flex-1 flex items-center justify-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 px-3 rounded-lg transition-all text-sm font-medium"
                        >
                          <Pencil className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete ${liability.name}?`)) onDeleteLiability(liability.id);
                          }}
                          className="flex-1 flex items-center justify-center gap-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 px-3 rounded-lg transition-all text-sm font-medium"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

