import { NextRequest, NextResponse } from 'next/server';
import { financialAgent } from '@/lib/financialAgent';
import { FinancialProfile } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const profile: FinancialProfile = await request.json();
    
    // Get full analysis
    const analysis = financialAgent.analyzeFinancialProfile(profile);
    
    // Return only recommendations
    return NextResponse.json({
      recommendations: analysis.recommendations,
      risks: analysis.risks,
    });
  } catch (error) {
    console.error('Recommendations error:', error);
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    );
  }
}

