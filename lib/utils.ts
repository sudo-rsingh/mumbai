export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function getCategoryColor(category: string): string {
  const colors: { [key: string]: string } = {
    housing: '#3b82f6',
    food: '#10b981',
    transportation: '#f59e0b',
    utilities: '#8b5cf6',
    healthcare: '#ef4444',
    entertainment: '#ec4899',
    shopping: '#14b8a6',
    education: '#6366f1',
    insurance: '#84cc16',
    debt: '#f97316',
    savings: '#22c55e',
    other: '#6b7280',
  };
  
  return colors[category.toLowerCase()] || colors.other;
}

export function getHealthScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  if (score >= 40) return 'text-orange-600';
  return 'text-red-600';
}

export function getSeverityColor(severity: string): string {
  const colors: { [key: string]: string } = {
    critical: 'bg-red-100 text-red-800 border-red-200',
    high: 'bg-orange-100 text-orange-800 border-orange-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-blue-100 text-blue-800 border-blue-200',
  };
  
  return colors[severity] || colors.low;
}

export function getPriorityColor(priority: string): string {
  const colors: { [key: string]: string } = {
    urgent: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-yellow-500',
    low: 'bg-blue-500',
  };
  
  return colors[priority] || colors.low;
}

