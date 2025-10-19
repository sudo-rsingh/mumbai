import { NextRequest, NextResponse } from 'next/server';
import { getAgent } from '@/lib/agent';
import { FinancialProfile } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { command, profile, apiKey } = body;

    if (!command || !profile) {
      return NextResponse.json(
        { error: 'Command and profile are required' },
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

    // Track profile updates
    let updatedProfile: FinancialProfile = profile;
    const updateProfile = (newProfile: FinancialProfile) => {
      updatedProfile = newProfile;
    };

    // Process command
    const response = await agent.processCommand(command, profile, updateProfile);

    return NextResponse.json({
      response,
      updatedProfile,
    });
  } catch (error: any) {
    console.error('Agent command error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process command' },
      { status: 500 }
    );
  }
}

