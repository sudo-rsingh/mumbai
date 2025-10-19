'use client';

import { useState, useEffect } from 'react';
import { FinancialProfile, Transaction, IncomeStream, FinancialGoal, Asset, Liability, AnalysisResult } from '@/lib/types';
import { storage } from '@/lib/storage';
import TransactionForm from '@/components/TransactionForm';
import IncomeStreamForm from '@/components/IncomeStreamForm';
import GoalForm from '@/components/GoalForm';
import GoalManager from '@/components/GoalManager';
import GoalsFundingProgress from '@/components/GoalsFundingProgress';
import WealthTracker from '@/components/WealthTracker';
import SpendingChart from '@/components/SpendingChart';
import RiskAlert from '@/components/RiskAlert';
import RecommendationCard from '@/components/RecommendationCard';
import FinancialHealthScore from '@/components/FinancialHealthScore';
import { formatCurrency, formatDate } from '@/lib/utils';
import { generateSampleData } from '@/lib/sampleData';
import AIAgentChat from '@/components/AIAgentChat';
import { TrendingUp, Wallet, Target, RefreshCw, Download, Upload, Sparkles } from 'lucide-react';

export default function Home() {
  const [profile, setProfile] = useState<FinancialProfile>(storage.initializeProfile());
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'add-data' | 'profile'>('dashboard');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastAnalyzed, setLastAnalyzed] = useState<Date | null>(null);

  // Load profile from storage on mount
  useEffect(() => {
    const savedProfile = storage.getProfile();
    if (savedProfile) {
      setProfile(savedProfile);
      analyzeProfile(savedProfile);
    }
  }, []);

  const analyzeProfile = async (profileData: FinancialProfile) => {
    if (profileData.transactions.length === 0 && profileData.incomeStreams.length === 0) {
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData),
      });

      if (response.ok) {
        const result: AnalysisResult = await response.json();
        setAnalysis(result);
        setLastAnalyzed(new Date());
      }
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddTransaction = (transaction: Transaction) => {
    const updatedTransactions = [...profile.transactions, transaction];
    const updatedProfile = { ...profile, transactions: updatedTransactions };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
    analyzeProfile(updatedProfile);
  };

  const handleAddIncomeStream = (stream: IncomeStream) => {
    const updatedStreams = [...profile.incomeStreams, stream];
    const updatedProfile = { ...profile, incomeStreams: updatedStreams };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
    analyzeProfile(updatedProfile);
  };

  const handleAddGoal = (goal: FinancialGoal) => {
    const goalWithId = { ...goal, id: goal.id || `goal_${Date.now()}` };
    const updatedGoals = [...profile.goals, goalWithId];
    const updatedProfile = { ...profile, goals: updatedGoals };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleUpdateGoal = (goal: FinancialGoal) => {
    const updatedGoals = profile.goals.map(g => g.id === goal.id ? goal : g);
    const updatedProfile = { ...profile, goals: updatedGoals };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleDeleteGoal = (goalId: string) => {
    const updatedGoals = profile.goals.filter(g => g.id !== goalId);
    const updatedProfile = { ...profile, goals: updatedGoals };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleAddAsset = (asset: Asset) => {
    const assetWithId = { ...asset, id: asset.id || `asset_${Date.now()}` };
    const updatedAssets = [...(profile.assets || []), assetWithId];
    const updatedProfile = { ...profile, assets: updatedAssets };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleUpdateAsset = (asset: Asset) => {
    const updatedAssets = (profile.assets || []).map(a => a.id === asset.id ? asset : a);
    const updatedProfile = { ...profile, assets: updatedAssets };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleDeleteAsset = (assetId: string) => {
    const updatedAssets = (profile.assets || []).filter(a => a.id !== assetId);
    const updatedProfile = { ...profile, assets: updatedAssets };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleAddLiability = (liability: Liability) => {
    const liabilityWithId = { ...liability, id: liability.id || `liability_${Date.now()}` };
    const updatedLiabilities = [...(profile.liabilities || []), liabilityWithId];
    const updatedProfile = { ...profile, liabilities: updatedLiabilities };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleUpdateLiability = (liability: Liability) => {
    const updatedLiabilities = (profile.liabilities || []).map(l => l.id === liability.id ? liability : l);
    const updatedProfile = { ...profile, liabilities: updatedLiabilities };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleDeleteLiability = (liabilityId: string) => {
    const updatedLiabilities = (profile.liabilities || []).filter(l => l.id !== liabilityId);
    const updatedProfile = { ...profile, liabilities: updatedLiabilities };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
  };

  const handleDeleteTransaction = (id: string) => {
    const updatedTransactions = profile.transactions.filter(t => t.id !== id);
    const updatedProfile = { ...profile, transactions: updatedTransactions };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
    analyzeProfile(updatedProfile);
  };

  const handleUpdateProfile = (updates: Partial<FinancialProfile>) => {
    const updatedProfile = { ...profile, ...updates };
    setProfile(updatedProfile);
    storage.saveProfile(updatedProfile);
    analyzeProfile(updatedProfile);
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(profile, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `financial-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string);
          setProfile(imported);
          storage.saveProfile(imported);
          analyzeProfile(imported);
        } catch (error) {
          alert('Failed to import data. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleLoadSampleData = () => {
    const sampleData = generateSampleData();
    setProfile(sampleData);
    storage.saveProfile(sampleData);
    analyzeProfile(sampleData);
    setActiveTab('dashboard');
  };

  const hasData = profile.transactions.length > 0 || profile.incomeStreams.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm">
                  <Sparkles className="w-6 h-6" />
                </span>
                AI Financial Coach
              </h1>
              <p className="text-indigo-100 mt-2 text-lg">Your intelligent financial companion</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleExportData}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-xl transition-all duration-200 border border-white/20 hover:scale-105 text-white font-medium"
                title="Export data"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export</span>
              </button>
              <label className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm px-5 py-2.5 rounded-xl cursor-pointer transition-all duration-200 border border-white/20 hover:scale-105 text-white font-medium">
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">Import</span>
                <input type="file" accept=".json" onChange={handleImportData} className="hidden" />
              </label>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`relative py-4 px-6 font-semibold text-sm transition-all duration-200 ${
                activeTab === 'dashboard'
                  ? 'text-indigo-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Dashboard
              {activeTab === 'dashboard' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('add-data')}
              className={`relative py-4 px-6 font-semibold text-sm transition-all duration-200 ${
                activeTab === 'add-data'
                  ? 'text-indigo-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Add Data
              {activeTab === 'add-data' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`relative py-4 px-6 font-semibold text-sm transition-all duration-200 ${
                activeTab === 'profile'
                  ? 'text-indigo-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Profile
              {activeTab === 'profile' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600"></span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <>
            {!hasData ? (
              <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-slate-200 animate-slide-in-up">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 mb-6">
                  <Wallet className="w-10 h-10 text-indigo-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-3">
                  Welcome to Your AI Financial Coach!
                </h2>
                <p className="text-slate-600 mb-8 max-w-xl mx-auto text-lg">
                  Start your journey to financial wellness with personalized insights powered by AI
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <button
                    onClick={() => setActiveTab('add-data')}
                    className="group relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 font-semibold hover:scale-105"
                  >
                    <span className="relative z-10">Get Started</span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </button>
                  <button
                    onClick={handleLoadSampleData}
                    className="group flex items-center gap-2 bg-white text-slate-700 px-8 py-4 rounded-xl border-2 border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-300 font-semibold hover:scale-105"
                  >
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    Try Sample Data
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slide-in-up">
                  <div className="group relative bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-emerald-100 font-medium">Total Income</p>
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <TrendingUp className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <p className="text-3xl font-bold text-white">
                        {analysis ? formatCurrency(analysis.incomePattern.totalIncome) : '-'}
                      </p>
                    </div>
                  </div>

                  <div className="group relative bg-gradient-to-br from-rose-500 to-pink-600 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-rose-100 font-medium">Total Expenses</p>
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <Wallet className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <p className="text-3xl font-bold text-white">
                        {analysis
                          ? formatCurrency(
                              analysis.spendingPatterns.reduce((sum, p) => sum + p.totalAmount, 0)
                            )
                          : '-'}
                      </p>
                    </div>
                  </div>

                  <div className="group relative bg-gradient-to-br from-violet-500 to-purple-600 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-violet-100 font-medium">Active Goals</p>
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <Target className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <p className="text-3xl font-bold text-white">{profile.goals.length}</p>
                    </div>
                  </div>
                </div>

                {isAnalyzing && (
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-center gap-3 animate-fade-in shadow-sm">
                    <div className="p-2 bg-white rounded-lg">
                      <RefreshCw className="w-5 h-5 text-indigo-600 animate-spin" />
                    </div>
                    <span className="text-slate-700 font-medium">Analyzing your financial data...</span>
                  </div>
                )}

                {analysis && (
                  <>
                    {/* Health Score and Risks */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                      <div className="lg:col-span-1">
                        <FinancialHealthScore
                          score={analysis.insights.financialHealthScore}
                          savingsRate={analysis.insights.savingsRate}
                          monthsOfRunway={analysis.insights.monthsOfRunway}
                        />
                      </div>
                      <div className="lg:col-span-2">
                        <RiskAlert risks={analysis.risks} />
                      </div>
                    </div>

                    {/* Spending Chart */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                      <SpendingChart patterns={analysis.spendingPatterns} />
                      
                      {/* Income Breakdown */}
                      <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-semibold mb-4">Income Streams</h3>
                        {analysis.incomePattern.streams.length > 0 ? (
                          <div className="space-y-3">
                            {analysis.incomePattern.streams.map((stream, idx) => (
                              <div key={idx} className="border-b pb-3">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="font-medium">{stream.source}</span>
                                  <span className="text-sm font-semibold">
                                    {stream.contribution.toFixed(1)}%
                                  </span>
                                </div>
                                <div className="flex items-center justify-between text-sm text-gray-600">
                                  <span className="capitalize">{stream.reliability}</span>
                                  <div className="w-full max-w-xs bg-gray-200 rounded-full h-2 ml-4">
                                    <div
                                      className="bg-green-500 h-2 rounded-full"
                                      style={{ width: `${stream.contribution}%` }}
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
                            <div className="pt-2 border-t">
                              <div className="flex justify-between text-sm">
                                <span>Average Monthly Income</span>
                                <span className="font-semibold">
                                  {formatCurrency(analysis.incomePattern.averageMonthlyIncome)}
                                </span>
                              </div>
                              <div className="flex justify-between text-sm mt-1">
                                <span>Income Variability</span>
                                <span className={`font-semibold ${
                                  analysis.incomePattern.variability > 50 ? 'text-red-600' : 'text-green-600'
                                }`}>
                                  {analysis.incomePattern.variability.toFixed(1)}%
                                </span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <p className="text-gray-500">No income data available</p>
                        )}
                      </div>
                    </div>

                    {/* Recommendations */}
                    <RecommendationCard recommendations={analysis.recommendations} />
                  </>
                )}

                {/* Goals & Funding Progress - Always show if there are goals */}
                {profile.goals.length > 0 && (
                  <div className="mt-8">
                    <GoalsFundingProgress goals={profile.goals} assets={profile.assets || []} />
                  </div>
                )}

                {lastAnalyzed && (
                  <div className="mt-6 text-center text-sm text-gray-500">
                    Last analyzed: {lastAnalyzed.toLocaleString()}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {activeTab === 'add-data' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TransactionForm onAdd={handleAddTransaction} />
              <IncomeStreamForm onAdd={handleAddIncomeStream} />
            </div>
            
            <GoalManager 
              goals={profile.goals}
              assets={profile.assets}
              onAdd={handleAddGoal}
              onUpdate={handleUpdateGoal}
              onDelete={handleDeleteGoal}
            />

            <WealthTracker
              assets={profile.assets || []}
              liabilities={profile.liabilities || []}
              onAddAsset={handleAddAsset}
              onUpdateAsset={handleUpdateAsset}
              onDeleteAsset={handleDeleteAsset}
              onAddLiability={handleAddLiability}
              onUpdateLiability={handleUpdateLiability}
              onDeleteLiability={handleDeleteLiability}
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
              <div></div>
              
              {/* Recent Transactions */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
                {profile.transactions.length > 0 ? (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {profile.transactions.slice(-10).reverse().map((txn) => (
                      <div key={txn.id} className="flex justify-between items-center border-b pb-2">
                        <div>
                          <p className="font-medium">{txn.category}</p>
                          <p className="text-xs text-gray-500">
                            {txn.description || 'No description'} • {formatDate(txn.date)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${
                            txn.type === 'income' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {txn.type === 'income' ? '+' : '-'}
                            {formatCurrency(txn.amount)}
                          </p>
                          <button
                            onClick={() => handleDeleteTransaction(txn.id)}
                            className="text-xs text-red-500 hover:text-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No transactions yet</p>
                )}
              </div>
            </div>

          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-2xl">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Profile Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Employment Type</label>
                  <select
                    value={profile.employmentType}
                    onChange={(e) => handleUpdateProfile({ 
                      employmentType: e.target.value as FinancialProfile['employmentType'] 
                    })}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="full-time">Full-time Employee</option>
                    <option value="part-time">Part-time Employee</option>
                    <option value="gig-worker">Gig Worker</option>
                    <option value="informal">Informal Sector</option>
                    <option value="self-employed">Self-employed</option>
                    <option value="mixed">Mixed Income Sources</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Risk Tolerance</label>
                  <select
                    value={profile.riskTolerance}
                    onChange={(e) => handleUpdateProfile({ 
                      riskTolerance: e.target.value as FinancialProfile['riskTolerance'] 
                    })}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="conservative">Conservative</option>
                    <option value="moderate">Moderate</option>
                    <option value="aggressive">Aggressive</option>
                  </select>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Data Summary</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>Transactions: {profile.transactions.length}</p>
                    <p>Income Streams: {profile.incomeStreams.length}</p>
                    <p>Goals: {profile.goals.length}</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
                        storage.clearProfile();
                        setProfile(storage.initializeProfile());
                        setAnalysis(null);
                        setActiveTab('add-data');
                      }
                    }}
                    className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
                  >
                    Clear All Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative mt-16 py-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjA1Ii8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-4">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">AI Financial Coach</h3>
            <p className="text-slate-300 mb-4 max-w-2xl mx-auto">
              Empowering your financial future with personalized insights powered by artificial intelligence
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Privacy First</span>
              </div>
              <span>•</span>
              <span>All data stored locally</span>
              <span>•</span>
              <span>No external servers</span>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Agent Chat */}
      <AIAgentChat 
        profile={profile} 
        onProfileUpdate={(updatedProfile) => {
          setProfile(updatedProfile);
          storage.saveProfile(updatedProfile);
          analyzeProfile(updatedProfile);
        }}
      />
    </div>
  );
}

