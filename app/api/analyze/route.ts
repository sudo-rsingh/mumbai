import { NextRequest, NextResponse } from 'next/server';
import { financialAgent } from '@/lib/financialAgent';
import { FinancialProfile } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const profile: FinancialProfile = await request.json();
    
    // Validate the profile
    if (!profile.transactions || !profile.incomeStreams) {
      return NextResponse.json(
        { error: 'Invalid profile data' },
        { status: 400 }
      );
    }

    // Perform analysis
    const analysis = financialAgent.analyzeFinancialProfile(profile);
    
    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze financial profile' },
      { status: 500 }
    );
  }
}

