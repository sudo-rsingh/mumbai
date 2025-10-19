'use client';

import { Risk } from '@/lib/types';
import { getSeverityColor } from '@/lib/utils';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

interface RiskAlertProps {
  risks: Risk[];
}

export default function RiskAlert({ risks }: RiskAlertProps) {
  const getIcon = (severity: string) => {
    if (severity === 'critical') return <AlertTriangle className="w-5 h-5" />;
    if (severity === 'high') return <AlertCircle className="w-5 h-5" />;
    return <Info className="w-5 h-5" />;
  };

  if (risks.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-green-800 font-medium">✓ No major financial risks detected</p>
        <p className="text-green-600 text-sm mt-1">Keep up the good work!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Risk Alerts</h3>
      {risks.map((risk) => (
        <div
          key={risk.id}
          className={`border rounded-lg p-4 ${getSeverityColor(risk.severity)}`}
        >
          <div className="flex items-start gap-3">
            {getIcon(risk.severity)}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold">{risk.message}</h4>
                <span className="text-xs font-medium uppercase px-2 py-1 rounded">
                  {risk.severity}
                </span>
              </div>
              <p className="text-sm">{risk.recommendation}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

