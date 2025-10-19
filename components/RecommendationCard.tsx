'use client';

import { Recommendation } from '@/lib/types';
import { getPriorityColor } from '@/lib/utils';
import { TrendingUp, Wallet, PiggyBank, CreditCard, DollarSign } from 'lucide-react';

interface RecommendationCardProps {
  recommendations: Recommendation[];
}

export default function RecommendationCard({ recommendations }: RecommendationCardProps) {
  const getIcon = (category: string) => {
    switch (category) {
      case 'saving': return <PiggyBank className="w-6 h-6" />;
      case 'spending': return <Wallet className="w-6 h-6" />;
      case 'investing': return <TrendingUp className="w-6 h-6" />;
      case 'debt': return <CreditCard className="w-6 h-6" />;
      case 'income': return <DollarSign className="w-6 h-6" />;
      default: return <PiggyBank className="w-6 h-6" />;
    }
  };

  if (recommendations.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-500 text-center">No recommendations available yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Personalized Recommendations</h3>
      {recommendations.map((rec) => (
        <div key={rec.id} className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-l-4" style={{ borderLeftColor: getPriorityColor(rec.priority).replace('bg-', '#') }}>
            <div className="flex items-start gap-4">
              <div className={`${getPriorityColor(rec.priority)} text-white p-3 rounded-full`}>
                {getIcon(rec.category)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-semibold">{rec.title}</h4>
                  <span className={`text-xs font-medium uppercase px-2 py-1 rounded text-white ${getPriorityColor(rec.priority)}`}>
                    {rec.priority}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3">{rec.description}</p>
                
                <div className="mb-3">
                  <p className="text-sm font-medium mb-2">Action Items:</p>
                  <ul className="space-y-1">
                    {rec.actionItems.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-start">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-blue-50 border border-blue-200 rounded p-2">
                  <p className="text-xs text-blue-800">
                    <strong>Impact:</strong> {rec.potentialImpact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

