'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { SpendingPattern } from '@/lib/types';
import { formatCurrency, getCategoryColor } from '@/lib/utils';

interface SpendingChartProps {
  patterns: SpendingPattern[];
}

export default function SpendingChart({ patterns }: SpendingChartProps) {
  const data = patterns.map(p => ({
    name: p.category,
    value: p.totalAmount,
  }));

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Spending by Category</h3>
      
      {data.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No spending data available</p>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getCategoryColor(entry.name)} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="mt-4 space-y-2">
            {patterns.slice(0, 5).map((pattern) => (
              <div key={pattern.category} className="flex justify-between items-center">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: getCategoryColor(pattern.category) }}
                  />
                  <span className="text-sm">{pattern.category}</span>
                </div>
                <div className="text-right">
                  <span className="font-medium">{formatCurrency(pattern.totalAmount)}</span>
                  <span className="text-xs text-gray-500 ml-2">
                    ({pattern.percentageOfIncome.toFixed(1)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

