'use client';

import { getHealthScoreColor, formatPercent } from '@/lib/utils';

interface FinancialHealthScoreProps {
  score: number;
  savingsRate: number;
  monthsOfRunway: number;
}

export default function FinancialHealthScore({ score, savingsRate, monthsOfRunway }: FinancialHealthScoreProps) {
  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Attention';
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Financial Health Score</h3>
      
      <div className="flex items-center justify-center mb-6">
        <div className="relative">
          <svg className="w-40 h-40 transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke={score >= 80 ? '#22c55e' : score >= 60 ? '#eab308' : score >= 40 ? '#f97316' : '#ef4444'}
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${(score / 100) * 440} 440`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-bold ${getHealthScoreColor(score)}`}>
              {score}
            </span>
            <span className="text-sm text-gray-500">out of 100</span>
          </div>
        </div>
      </div>
      
      <div className="text-center mb-4">
        <p className={`text-2xl font-semibold ${getHealthScoreColor(score)}`}>
          {getScoreLabel(score)}
        </p>
      </div>

      <div className="space-y-3 pt-4 border-t">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Savings Rate</span>
          <span className={`font-semibold ${savingsRate >= 20 ? 'text-green-600' : savingsRate >= 10 ? 'text-yellow-600' : 'text-red-600'}`}>
            {formatPercent(savingsRate)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Months of Runway</span>
          <span className={`font-semibold ${monthsOfRunway >= 6 ? 'text-green-600' : monthsOfRunway >= 3 ? 'text-yellow-600' : 'text-red-600'}`}>
            {monthsOfRunway.toFixed(1)} months
          </span>
        </div>
      </div>
    </div>
  );
}

