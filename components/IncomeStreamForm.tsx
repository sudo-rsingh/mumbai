'use client';

import { useState } from 'react';
import { IncomeStream } from '@/lib/types';
import { generateId } from '@/lib/utils';

interface IncomeStreamFormProps {
  onAdd: (stream: IncomeStream) => void;
}

export default function IncomeStreamForm({ onAdd }: IncomeStreamFormProps) {
  const [source, setSource] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState<IncomeStream['frequency']>('monthly');
  const [reliability, setReliability] = useState<IncomeStream['reliability']>('consistent');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!source || !amount) return;

    const stream: IncomeStream = {
      id: generateId(),
      source,
      amount: parseFloat(amount),
      frequency,
      reliability,
      date,
    };

    onAdd(stream);
    
    // Reset form
    setSource('');
    setAmount('');
    setFrequency('monthly');
    setReliability('consistent');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
          <span className="text-white text-sm">💰</span>
        </div>
        Add Income Stream
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Source</label>
          <input
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="e.g., Main Job, Freelance, Uber"
            required
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Amount (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            step="0.01"
            required
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Frequency</label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as IncomeStream['frequency'])}
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            <option value="one-time">One-time</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="bi-weekly">Bi-weekly</option>
            <option value="monthly">Monthly</option>
            <option value="irregular">Irregular</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Reliability</label>
          <select
            value={reliability}
            onChange={(e) => setReliability(e.target.value as IncomeStream['reliability'])}
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          >
            <option value="consistent">Consistent</option>
            <option value="variable">Variable</option>
            <option value="uncertain">Uncertain</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3.5 px-4 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold hover:scale-[1.02]"
        >
          Add Income Stream
        </button>
      </div>
    </form>
  );
}

