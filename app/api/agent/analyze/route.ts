import { NextRequest, NextResponse } from 'next/server';
import { getAgent } from '@/lib/agent';
import { FinancialProfile } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { profile, apiKey } = body;

    if (!profile) {
      return NextResponse.json(
        { error: 'Profile is required' },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key is required' },
        { status: 400 }
      );
    }

    // Initialize or get agent
    const agent = getAgent(apiKey);

    // Get analysis
    const analysis = await agent.analyzeFinances(profile);

    return NextResponse.json({
      analysis,
    });
  } catch (error: any) {
    console.error('Agent analyze error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze finances' },
      { status: 500 }
    );
  }
}

