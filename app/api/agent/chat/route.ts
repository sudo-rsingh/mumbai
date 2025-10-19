import { NextRequest, NextResponse } from 'next/server';
import { getAgent } from '@/lib/agent';
import { FinancialProfile } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, profile, conversationHistory, apiKey } = body;

    if (!message || !profile) {
      return NextResponse.json(
        { error: 'Message and profile are required' },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key is required. Set it in your environment or pass it in the request.' },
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

    // Process message with agent
    const result = await agent.chat(
      message,
      profile,
      updateProfile,
      conversationHistory || []
    );

    return NextResponse.json({
      response: result.response,
      updatedProfile,
      conversationHistory: result.updatedHistory,
    });
  } catch (error: any) {
    console.error('Agent chat error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process chat message' },
      { status: 500 }
    );
  }
}

