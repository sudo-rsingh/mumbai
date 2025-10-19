import { NextRequest, NextResponse } from 'next/server';
import { financialAgent } from '@/lib/financialAgent';
import { FinancialProfile } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const profile: FinancialProfile = await request.json();
    
    // Get analysis
    const analysis = financialAgent.analyzeFinancialProfile(profile);
    
    // Return insights and patterns
    return NextResponse.json({
      insights: analysis.insights,
      spendingPatterns: analysis.spendingPatterns,
      incomePattern: analysis.incomePattern,
    });
  } catch (error) {
    console.error('Insights error:', error);
    return NextResponse.json(
      { error: 'Failed to generate insights' },
      { status: 500 }
    );
  }
}

