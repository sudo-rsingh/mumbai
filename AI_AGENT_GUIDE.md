# AI Agent Integration Guide

## 🤖 Overview

The AI Financial Coaching Agent uses OpenAI's GPT-4 with function calling to provide conversational interaction with all features of the financial coaching website. Users can chat naturally with the AI to manage their finances instead of using forms.

## 🎯 Capabilities

The AI agent can:

### 1. **Transaction Management**
- Add income transactions: "I earned ₹5000 from freelance work today"
- Add expense transactions: "Add expense of ₹800 for groceries"
- Track recurring expenses: "Add monthly rent of ₹15000"
- View recent transactions: "Show my last 10 transactions"

### 2. **Income Stream Management**
- Add income sources: "I have a monthly salary of ₹50000"
- Track gig income: "Add Uber income of ₹3000, it's irregular and variable"
- Multiple sources: "I also get ₹5000 from investments monthly"
- View income summary: "What are my income sources?"

### 3. **Financial Goal Management**
- Create goals: "I want to save ₹100000 for an emergency fund by December 2025"
- Track progress: "How much progress have I made on my goals?"
- Update goals: "I saved ₹5000 towards my laptop fund, update it"
- Modify targets: "Change my emergency fund target to ₹150000"
- Adjust deadlines: "Extend my laptop goal deadline to December"
- Change priority: "Make my emergency fund high priority"
- **Link assets to goals**: "Link my mutual funds to my car purchase goal"
- **Get funding recommendations**: "Which assets should I use for my house down payment?"
- **Create with funding**: "Add a goal for a new laptop worth ₹80000, funded by liquidating my stocks"

### 4. **Financial Analysis**
- Health check: "What's my financial health status?"
- Spending analysis: "Where am I spending the most?"
- Income analysis: "How stable is my income?"
- Risk assessment: "What are my financial risks?"

### 5. **Personalized Recommendations**
- Get advice: "Give me recommendations to improve my finances"
- Category-specific: "How can I reduce my food expenses?"
- Goal planning: "Help me reach my savings goal faster"
- Tips: "Give me some financial health tips"

### 6. **Profile Management**
- Update settings: "Set my employment type to gig worker"
- Risk tolerance: "I'm a conservative investor"
- View profile: "What's my current profile?"

## 🏗️ Architecture

```
User Message
    ↓
AIAgentChat Component (React)
    ↓
POST /api/agent/chat
    ↓
FinancialCoachingAgent (lib/agent/index.ts)
    ↓
OpenAI API (GPT-4 with function calling)
    ↓
Agent Tools (lib/agent/tools.ts)
    ↓
Financial Profile Updated
    ↓
Response to User
```

## 📦 Components

### 1. Agent Tools (`lib/agent/tools.ts`)

**22 Tools Available:**

| Tool | Function | Description |
|------|----------|-------------|
| `add_transaction` | Add income/expense | Records a transaction with amount, type, category, date |
| `add_income_stream` | Add income source | Tracks income streams with frequency and reliability |
| `add_financial_goal` | Set goal | Creates financial goals with targets, deadlines, and optional funding sources |
| `update_financial_goal` | Update goal | Updates existing goal (name, amount, progress, deadline, priority, funding) |
| `delete_financial_goal` | Delete goal | Permanently removes a goal by ID |
| `link_assets_to_goal` | Link funding sources | Connects assets to goals as funding sources with strategy |
| `get_asset_allocation_recommendations` | Asset allocation advice | Suggests optimal asset-goal pairings and shows availability |
| `get_financial_analysis` | Full analysis | Returns health score, patterns, risks |
| `get_recommendations` | AI advice | Provides personalized recommendations |
| `get_spending_summary` | Spending report | Shows spending by category |
| `get_income_summary` | Income report | Shows income sources and variability |
| `get_goals_progress` | Goal tracking | Shows progress on all goals with IDs for updating |
| `get_recent_transactions` | Transaction list | Returns recent transactions with filters |
| `update_profile_settings` | Update profile | Changes employment type or risk tolerance |
| `get_financial_health_tips` | Health tips | Provides personalized tips based on status |
| `add_asset` | Add asset | Track wealth assets (stocks, real estate, gold, etc.) |
| `update_asset` | Update asset | Modify existing asset details |
| `delete_asset` | Delete asset | Remove asset from tracking |
| `add_liability` | Add liability | Track loans given/taken, debts |
| `update_liability` | Update liability | Modify existing liability |
| `delete_liability` | Delete liability | Remove liability from tracking |
| `get_net_worth` | Net worth | Complete wealth summary with assets & liabilities |

### 2. Agent Core (`lib/agent/index.ts`)

**FinancialCoachingAgent Class:**

```typescript
class FinancialCoachingAgent {
  // Conversational chat with context
  chat(message, profile, updateProfile, history)
  
  // Quick analysis without conversation
  analyzeFinances(profile)
  
  // Process single command
  processCommand(command, profile, updateProfile)
}
```

### 3. API Endpoints

**Three endpoints for different use cases:**

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/agent/chat` | POST | Full conversational interface with history |
| `/api/agent/command` | POST | Single command without context |
| `/api/agent/analyze` | POST | Quick financial analysis |

### 4. React Component (`components/AIAgentChat.tsx`)

**Features:**
- Floating chat button (bottom-right)
- Full chat interface with history
- API key management in settings
- Quick action suggestions
- Real-time profile updates
- Message timestamps
- Loading indicators

## 🚀 Setup & Usage

### Step 1: Get OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Create an account or sign in
3. Create a new API key
4. Copy the key (starts with `sk-`)

### Step 2: Configure the Agent

1. Click the chat button (bottom-right of the page)
2. Click the settings icon (gear)
3. Paste your OpenAI API key
4. Click "Save"

The API key is stored in your browser's localStorage for convenience.

### Step 3: Start Chatting

**Try these example queries:**

#### Transaction Management
```
"Add expense of ₹500 for lunch today"
"I earned ₹3000 from freelance work"
"Add monthly rent of ₹15000"
"Show my last 10 transactions"
"What did I spend on food this month?"
```

#### Income Tracking
```
"I have a monthly salary of ₹50000"
"Add Uber income of ₹5000, it's irregular"
"I get ₹3000 from investments monthly"
"What are my income sources?"
"How variable is my income?"
```

#### Financial Goals
```
"I want to save ₹100000 for emergency fund by June 2025"
"Create a high priority goal for new laptop worth ₹80000"
"How much progress on my goals?"
"Update my laptop goal to ₹90000"
"I saved ₹5000 towards emergency fund, update the progress"
"Change the deadline for my laptop goal to December 2025"
"Make my emergency fund high priority"
"Delete my vacation goal"
"Remove the laptop goal"
"Help me reach my emergency fund goal"
```

#### Analysis & Advice
```
"What's my financial health?"
"Give me recommendations"
"Where am I overspending?"
"What are my financial risks?"
"How can I improve my savings?"
"Give me some tips"
```

#### Profile Management
```
"Set my employment type to gig worker"
"I'm a conservative investor"
"Change my risk tolerance to aggressive"
```

## 💡 Example Conversations

### Example 1: Getting Started

**User:** "Hi, I want to start tracking my finances"

**AI:** "Great! I'd be happy to help you start tracking your finances. Let me guide you through the process. First, I need to understand your financial situation better. Could you tell me:

1. What's your primary source of income? (e.g., salary, freelance, gig work)
2. Roughly how much do you earn per month?
3. Do you have any regular expenses you'd like to track?

Let's start with your income sources, and we'll build from there!"

### Example 2: Adding Transactions

**User:** "Add expense of ₹1200 for groceries today"

**AI:** "✓ Successfully added expense transaction: Food - ₹1,200

I've recorded your grocery expense. Your current financial health:
- Total expenses for the period: ₹1,200
- Keep tracking your expenses daily for better insights!

Would you like to add more transactions or see your spending summary?"

### Example 3: Financial Analysis

**User:** "What's my financial health status?"

**AI:** "Here's your comprehensive financial health analysis:

💚 **Financial Health Score: 75/100** (Good)

📊 **Key Metrics:**
- Savings Rate: 22.5%
- Months of Runway: 4.2 months
- Burn Rate: ₹28,500/month

💰 **Income:**
- Total: ₹65,000
- Average Monthly: ₹65,000
- Variability: 15.2% (stable)

📈 **Top Spending Categories:**
1. Housing: ₹15,000 (23.1% of income, stable)
2. Food: ₹8,500 (13.1% of income, stable)
3. Transportation: ₹4,200 (6.5% of income, stable)

⚠️ **Active Risks:** 1
- [MEDIUM] Food spending is increasing and now represents 13.1% of income

You're doing well overall! Your savings rate is above the recommended 20%. Let me know if you'd like specific recommendations."

### Example 4: Getting Recommendations

**User:** "Give me recommendations to improve"

**AI:** "Based on your financial profile, here are my top 3 personalized recommendations:

🎯 **1. [HIGH] Optimize Your Food Spending**
Your food expenses are ₹8,500 (13.1% of income)

Action Items:
1. Review each food transaction for unnecessary spending
2. Look for lower-cost alternatives or negotiate better rates
3. Set a monthly budget limit 10-15% below current spending
4. Use cash or designated account to increase awareness

Potential Impact: Reducing by 20% could save ₹1,700/period

💰 **2. [HIGH] Build Your Savings Habit**
Your savings rate is 22.5%, which is good!

Action Items:
1. Automate savings of ₹1,000 weekly
2. Use 'pay yourself first' method
3. Open a separate savings account
4. Track progress visually

Potential Impact: Maintain current savings rate for long-term wealth

📈 **3. [MEDIUM] Start Growing Your Wealth**
You're in a strong position to invest

Action Items:
1. Start with low-cost index funds or ETFs
2. Set up automatic monthly investments (SIP)
3. Learn about tax-advantaged accounts
4. Keep 3-6 months expenses in liquid emergency fund

Potential Impact: Historical returns of 10-12% vs 3-4% in savings

Would you like me to help you implement any of these recommendations?"

### Example 5: Updating a Financial Goal

**User:** "Show my goals"

**AI:** "Here are your current financial goals:

Goals (2):

1. Emergency Fund [ID: goal_abc123]
   Progress: 30% (₹30,000/₹100,000)
   Priority: medium | Deadline: 2025-12-31

2. New Laptop [ID: goal_xyz789]
   Progress: 0% (₹0/₹80,000)
   Priority: high | Deadline: 2025-06-30"

**User:** "I saved ₹10,000 more for emergency fund, update it"

**AI:** "✓ Updated goal: progress to ₹40,000

Great progress! Your Emergency Fund is now at 40% (₹40,000/₹100,000). You're ₹60,000 away from your target. Keep up the excellent work!"

**User:** "Change the laptop goal target to ₹90,000 and push deadline to December"

**AI:** "✓ Updated goal: target to ₹90,000, deadline to 2025-12-31

I've updated your New Laptop goal:
- Target: ₹90,000 (increased from ₹80,000)
- New deadline: December 31, 2025
- Progress: 0% (₹0/₹90,000)

The extended deadline gives you more time to save. Would you like help creating a savings plan?"

**User:** "Delete the laptop goal"

**AI:** "✓ Deleted goal: New Laptop

The goal has been removed from your profile. You now have 1 active goal remaining. Would you like to create a new goal or adjust your remaining goals?"

### Example 6: Goal-Asset Linking

**User:** "Show my net worth"

**AI:** "Here's your complete wealth summary:

💰 **Net Worth: ₹585,000**

**Assets (₹650,000):**
1. Mutual Funds Portfolio [ID: asset_mf123]
   Type: mutual-funds | Value: ₹350,000

2. Stock Portfolio [ID: asset_stk456]
   Type: stocks | Value: ₹200,000

3. Fixed Deposit [ID: asset_fd789]
   Type: fixed-deposit | Value: ₹100,000

**Liabilities (₹65,000):**
1. Personal Loan [ID: liab_pl001]
   Type: personal-loan | Amount: ₹65,000

Your assets exceed liabilities by ₹585,000. Would you like recommendations for asset allocation?"

**User:** "I want to buy a car for ₹500,000 in 6 months. Which assets should I use?"

**AI:** "Let me analyze your assets for the car purchase goal...

📊 **Asset Allocation Recommendations**

🎯 **Recommendations for: Car Purchase**
   Target: ₹500,000

**Suggested Assets to Link:**
1. Mutual Funds Portfolio: ₹350,000 (mutual-funds)
2. Stock Portfolio: ₹200,000 (stocks)

✓ **Can be fully funded from available assets!**

Total Available: ₹550,000 (covers 110% of target)

**My Recommendation:**
Use a mixed strategy - liquidate ₹350,000 from mutual funds and ₹150,000 from stocks. This leaves you with ₹50,000 buffer in stocks for emergencies.

Would you like me to create the goal with these assets linked?"

**User:** "Yes, create a high priority car goal with deadline June 2026, funded by liquidating both mutual funds and stocks"

**AI:** "✓ Goal added: Car Purchase (Target: ₹500,000)
  Funding Strategy: liquidate-asset
  Linked Assets: Mutual Funds Portfolio, Stock Portfolio
  Total Available: ₹550,000
  ✓ Fully funded! You have enough to achieve this goal.

Perfect! Your car purchase goal is now set up and fully funded. The dashboard will show:
- Goal progress tracking
- Linked asset values
- Funding status

You can liquidate these assets anytime you're ready to purchase. Would you like help planning the tax implications of liquidating these investments?"

**User:** "Get allocation recommendations for all my goals"

**AI:** "📊 **Asset Allocation Recommendations**

💰 Total Wealth: ₹650,000
🎯 Allocated to Goals: ₹500,000 (76.9%)
✨ Available: ₹150,000 (23.1%)

**📋 Asset Status:**

1. Mutual Funds Portfolio (mutual-funds)
   Value: ₹350,000
   Allocated: ₹350,000 (100.0%)
   Available: ₹0
   Linked Goals: Car Purchase

2. Stock Portfolio (stocks)
   Value: ₹200,000
   Allocated: ₹150,000 (75.0%)
   Available: ₹50,000
   Linked Goals: Car Purchase

3. Fixed Deposit (fixed-deposit)
   Value: ₹100,000
   Allocated: ₹0 (0.0%)
   Available: ₹100,000
   Linked Goals: None

🔗 **Unlinked Goals:**
  1. Emergency Fund: ₹100,000

💡 **Tip:** Consider linking your Fixed Deposit to the Emergency Fund goal for better planning!"

**User:** "Link my fixed deposit to emergency fund with mixed strategy"

**AI:** "✓ Linked assets to goal: Emergency Fund
  Strategy: mixed
  Linked Assets: Fixed Deposit
  Total Available: ₹100,000
  Goal Target: ₹100,000
  ✓ Fully funded! You have enough to achieve this goal.

Excellent! Your emergency fund is now fully backed by your fixed deposit. You can:
- Keep it as a safety net
- Use mixed strategy to build beyond ₹100,000 with new savings
- Track funding status in the dashboard

All your major goals are now funded and tracked!"

## 🔧 Technical Details

### Function Calling Flow

1. User sends a message
2. AI receives message with context (profile + conversation history)
3. AI decides which tools to call based on message intent
4. Tools execute and modify profile or return data
5. AI receives tool results
6. AI formulates natural language response
7. Updated profile saved to localStorage
8. Dashboard refreshes with new data

### Tool Execution Example

**User Input:** "Add expense of ₹500 for lunch"

**AI Decision:**
```json
{
  "function_call": {
    "name": "add_transaction",
    "arguments": {
      "amount": 500,
      "type": "expense",
      "category": "Food",
      "description": "lunch",
      "date": "2025-10-19"
    }
  }
}
```

**Tool Execution:**
```typescript
addTransaction(context, {
  amount: 500,
  type: 'expense',
  category: 'Food',
  description: 'lunch',
  date: '2025-10-19'
})
// Returns: "Successfully added expense transaction: Food - ₹500"
```

**AI Response:**
"✓ I've added your lunch expense of ₹500 to your food category. Your total food spending is now updated in the dashboard!"

### Context Management

The agent maintains conversation context across messages:

```typescript
conversationHistory = [
  { role: 'system', content: 'You are a financial coach...' },
  { role: 'user', content: 'Add ₹500 lunch' },
  { role: 'assistant', content: 'Added successfully' },
  { role: 'user', content: 'What did I spend today?' },
  // AI can reference previous transactions
]
```

## 🎨 UI Features

### Chat Interface

- **Floating Button:** Always accessible at bottom-right
- **Full Chat Window:** 400px x 600px overlay
- **Message History:** Scrollable conversation
- **Quick Actions:** Pre-defined queries for new users
- **Settings Panel:** API key management
- **Loading States:** Visual feedback during processing

### Design Elements

- **User Messages:** Blue background, right-aligned
- **AI Messages:** Gray background, left-aligned
- **Timestamps:** Small text showing time
- **Icons:** Lucide React icons for visual clarity
- **Gradients:** Blue to purple for branding consistency

## 📊 Performance Considerations

### API Costs

OpenAI API pricing (approximate):
- **GPT-4 Turbo:** ~$0.01 per 1K input tokens, ~$0.03 per 1K output tokens
- **Average Query:** 1000-2000 tokens = $0.02-$0.05 per message

**Cost Optimization:**
- Use GPT-4 Turbo (cheaper than GPT-4)
- Limit conversation history length
- Cache common responses (optional)
- Use command mode for simple queries

### Response Time

- **Typical Response:** 2-5 seconds
- **Complex Analysis:** 3-7 seconds
- **Function Calls:** +1-2 seconds per tool

**Optimization:**
- Process multiple tools in parallel (when possible)
- Use streaming responses (future enhancement)
- Local caching of analysis results

## 🔒 Security & Privacy

### Data Handling

- **API Key:** Stored in browser localStorage (user's device only)
- **Conversations:** Not persisted (cleared on page refresh)
- **Profile Updates:** Saved to localStorage (never sent to external servers except OpenAI)
- **OpenAI Data:** Processed by OpenAI API (see OpenAI privacy policy)

### Best Practices

1. **Never share your API key:** Keep it private
2. **Monitor usage:** Check OpenAI dashboard for costs
3. **Set spending limits:** Configure in OpenAI account
4. **Use environment variables:** For production deployments

### Production Deployment

For production, use environment variables instead of user-provided keys:

```typescript
// .env.local
OPENAI_API_KEY=sk-your-key-here

// In API route
const apiKey = process.env.OPENAI_API_KEY;
```

## 🐛 Troubleshooting

### "API key is required"
- Click settings icon in chat
- Enter your OpenAI API key
- Click "Save"

### "Failed to get response"
- Check your API key is valid
- Ensure you have OpenAI API credits
- Check browser console for errors
- Verify internet connection

### "Rate limit exceeded"
- You've hit OpenAI's rate limit
- Wait a few seconds and retry
- Consider upgrading OpenAI plan

### Profile not updating
- Check that profile callback is working
- Verify localStorage has space
- Check browser console for errors

### Slow responses
- Normal for complex queries
- GPT-4 typically takes 2-5 seconds
- Consider using command endpoint for simple queries

## 📈 Future Enhancements

### Planned Features

1. **Streaming Responses:** Real-time text generation
2. **Voice Input:** Speech-to-text for hands-free use
3. **Conversation Memory:** Persist important context
4. **Proactive Suggestions:** AI initiates helpful reminders
5. **Multi-language Support:** Conversations in local languages
6. **Budget Alerts:** Real-time overspending notifications
7. **Goal Coaching:** Weekly check-ins and encouragement
8. **Receipt Scanning:** OCR integration via agent
9. **Report Generation:** Monthly summaries via chat
10. **Family Sharing:** Multi-user conversations

### Advanced Use Cases

- **Scenario Planning:** "What if I reduce food spending by 20%?"
- **Bill Negotiation:** "Help me draft an email to reduce my rent"
- **Investment Advice:** "Should I invest in stocks or fixed deposits?"
- **Tax Planning:** "How can I save on taxes this year?"
- **Debt Strategy:** "What's the best way to pay off my loans?"

## 📚 Additional Resources

### OpenAI Documentation
- Function Calling: https://platform.openai.com/docs/guides/function-calling
- GPT-4 API: https://platform.openai.com/docs/models/gpt-4-turbo-and-gpt-4
- Best Practices: https://platform.openai.com/docs/guides/prompt-engineering

### Code References
- Agent Tools: `/lib/agent/tools.ts`
- Agent Core: `/lib/agent/index.ts`
- API Routes: `/app/api/agent/`
- UI Component: `/components/AIAgentChat.tsx`

---

## 🎉 Summary

The AI Agent integration provides a natural, conversational interface to all financial coaching features. Users can:

✅ **Speak naturally** instead of filling forms
✅ **Get instant analysis** without clicking through menus
✅ **Receive personalized advice** based on real data
✅ **Save time** with automated data entry
✅ **Learn** through conversational explanations

The agent is powered by OpenAI's GPT-4, uses function calling for reliable tool execution, and maintains conversation context for natural interactions.

**Ready to try it? Click the chat button and start your financial journey!** 💬🚀

