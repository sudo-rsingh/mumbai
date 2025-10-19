import OpenAI from 'openai';
import { FinancialProfile } from '../types';
import { agentTools, AgentContext } from './tools';

/**
 * Financial Coaching AI Agent
 * Uses OpenAI's function calling to interact with financial data
 */

export class FinancialCoachingAgent {
  private openai: OpenAI;
  private model: string = 'gpt-4-turbo-preview';

  constructor(apiKey: string) {
    this.openai = new OpenAI({ apiKey });
  }

  /**
   * Process a user message and execute appropriate tools
   */
  async chat(
    message: string,
    profile: FinancialProfile,
    updateProfile: (profile: FinancialProfile) => void,
    conversationHistory: OpenAI.Chat.ChatCompletionMessageParam[] = []
  ): Promise<{ response: string; updatedHistory: OpenAI.Chat.ChatCompletionMessageParam[] }> {
    try {
      const context: AgentContext = { profile, updateProfile };

      // Build messages array with system prompt
      const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
        {
          role: 'system',
          content: `You are a concise financial coaching AI. Keep responses SHORT and to the point.

Your role:
- Track income and expenses
- Manage income streams  
- Set financial goals
- Analyze spending patterns
- Identify risks
- Give actionable advice

Response style:
- Keep it brief (2-3 sentences max for confirmations)
- Use bullet points for lists
- Be direct and friendly
- Confirm actions simply
- Use ₹ for currency
- Break long info into short chunks

Examples:
✓ "Added ₹500 lunch expense. Total spending today: ₹1,200."
✗ "I've successfully added your lunch expense of ₹500 to your financial records. Your total spending for today is now ₹1,200. Keep tracking your expenses for better insights!"

When giving analysis:
- Lead with the key number
- Then 2-3 bullet points
- End with one action item`,
        },
        ...conversationHistory,
        { role: 'user', content: message },
      ];

      // Convert tools to OpenAI function format
      const functions: OpenAI.Chat.ChatCompletionCreateParams.Function[] = Object.values(agentTools).map(tool => ({
        name: tool.name,
        description: tool.description,
        parameters: tool.parameters,
      }));

      // Initial API call
      let response = await this.openai.chat.completions.create({
        model: this.model,
        messages,
        functions,
        function_call: 'auto',
        temperature: 0.7,
      });

      let assistantMessage = response.choices[0].message;
      const newHistory: any[] = [...conversationHistory, { role: 'user', content: message }];

      // Handle function calls
      while (assistantMessage.function_call) {
        const functionName = assistantMessage.function_call.name;
        const functionArgs = JSON.parse(assistantMessage.function_call.arguments);

        // Find and execute the tool
        const tool = Object.values(agentTools).find(t => t.name === functionName);
        let functionResult = 'Function not found';

        if (tool) {
          functionResult = await tool.function(context, functionArgs);
        }

        // Add function call and result to history
        newHistory.push(assistantMessage);
        newHistory.push({
          role: 'function',
          name: functionName,
          content: functionResult,
        });

        // Continue conversation with function result
        response = await this.openai.chat.completions.create({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: `Keep responses SHORT. Max 2-3 sentences. Use bullet points. Be concise and actionable.`,
            },
            ...newHistory,
          ] as any,
          functions,
          function_call: 'auto',
          temperature: 0.7,
        });

        assistantMessage = response.choices[0].message;
      }

      // Final response
      newHistory.push(assistantMessage);

      return {
        response: assistantMessage.content || 'I apologize, but I encountered an issue generating a response.',
        updatedHistory: newHistory,
      };
    } catch (error) {
      console.error('Agent error:', error);
      throw error;
    }
  }

  /**
   * Get a quick analysis without conversation
   */
  async analyzeFinances(profile: FinancialProfile): Promise<string> {
    const context: AgentContext = {
      profile,
      updateProfile: () => {}, // No updates in analysis mode
    };

    const analysis = await agentTools.getFinancialAnalysis.function(context);
    const recommendations = await agentTools.getRecommendations.function(context);

    return `${analysis}\n\n${recommendations}`;
  }

  /**
   * Process a quick command without full conversation context
   */
  async processCommand(
    command: string,
    profile: FinancialProfile,
    updateProfile: (profile: FinancialProfile) => void
  ): Promise<string> {
    const { response } = await this.chat(command, profile, updateProfile, []);
    return response;
  }
}

/**
 * Create a singleton agent instance
 */
let agentInstance: FinancialCoachingAgent | null = null;

export function getAgent(apiKey?: string): FinancialCoachingAgent {
  if (!agentInstance && apiKey) {
    agentInstance = new FinancialCoachingAgent(apiKey);
  }
  
  if (!agentInstance) {
    throw new Error('Agent not initialized. Provide API key on first call.');
  }
  
  return agentInstance;
}

/**
 * Reset agent instance (useful for testing or changing API keys)
 */
export function resetAgent(): void {
  agentInstance = null;
}

