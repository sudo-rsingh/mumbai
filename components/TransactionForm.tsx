'use client';

import { useState } from 'react';
import { Transaction } from '@/lib/types';
import { generateId } from '@/lib/utils';

interface TransactionFormProps {
  onAdd: (transaction: Transaction) => void;
}

const EXPENSE_CATEGORIES = [
  'Housing', 'Food', 'Transportation', 'Utilities', 'Healthcare',
  'Entertainment', 'Shopping', 'Education', 'Insurance', 'Debt', 'Other'
];

const INCOME_CATEGORIES = [
  'Salary', 'Freelance', 'Business', 'Investment', 'Rental', 'Gift', 'Other'
];

export default function TransactionForm({ onAdd }: TransactionFormProps) {
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isRecurring, setIsRecurring] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !category) return;

    const transaction: Transaction = {
      id: generateId(),
      amount: parseFloat(amount),
      type,
      category,
      description,
      date,
      isRecurring,
    };

    onAdd(transaction);
    
    // Reset form
    setAmount('');
    setDescription('');
    setCategory('');
  };

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <span className="text-white text-sm">+</span>
        </div>
        Add Transaction
      </h3>
      
      <div className="space-y-5">
        <div className="flex gap-3 p-1 bg-slate-100 rounded-xl">
          <label className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg cursor-pointer transition-all ${
            type === 'expense' 
              ? 'bg-white shadow-md text-indigo-600 font-semibold' 
              : 'text-slate-600 hover:text-slate-900'
          }`}>
            <input
              type="radio"
              value="expense"
              checked={type === 'expense'}
              onChange={(e) => setType(e.target.value as 'expense')}
              className="sr-only"
            />
            💸 Expense
          </label>
          <label className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg cursor-pointer transition-all ${
            type === 'income' 
              ? 'bg-white shadow-md text-emerald-600 font-semibold' 
              : 'text-slate-600 hover:text-slate-900'
          }`}>
            <input
              type="radio"
              value="income"
              checked={type === 'income'}
              onChange={(e) => setType(e.target.value as 'income')}
              className="sr-only"
            />
            💰 Income
          </label>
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
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none bg-white"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
            <input
              type="checkbox"
              checked={isRecurring}
              onChange={(e) => setIsRecurring(e.target.checked)}
              className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
            />
            <span className="text-sm font-medium text-slate-700">Recurring transaction</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 px-4 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold hover:scale-[1.02]"
        >
          Add Transaction
        </button>
      </div>
    </form>
  );
}

