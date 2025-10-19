# AI Agent Testing Guide

## 🧪 How to Test the AI Agent

### Prerequisites

1. **OpenAI API Key**: Get one from https://platform.openai.com/api-keys
2. **Application Running**: Make sure the app is running with `npm run dev`

### Testing Steps

#### 1. Start the Application

```bash
cd /home/ubuntu/mumbai
npm run dev
```

Open http://localhost:3000

#### 2. Configure the Agent

1. Click the chat button (purple circle at bottom-right)
2. Click the settings icon (gear icon)
3. Paste your OpenAI API key
4. Click "Save"

#### 3. Test Basic Conversation

Try: **"Hello, can you help me with my finances?"**

Expected response: Welcoming message explaining capabilities

#### 4. Test Transaction Adding

Try: **"Add expense of ₹500 for lunch today"**

Expected:
- Confirmation message
- Transaction appears in "Add Data" tab
- Dashboard updates with new expense

#### 5. Test Income Stream

Try: **"I have a monthly salary of ₹50000"**

Expected:
- Income stream added
- Dashboard shows updated income
- Analysis refreshes

#### 6. Test Financial Goal

Try: **"I want to save ₹100000 for emergency fund by June 2025, make it high priority"**

Expected:
- Goal created
- Visible in goals section
- Agent confirms creation

#### 7. Test Analysis

Try: **"What's my financial health status?"**

Expected:
- Comprehensive health score
- Spending breakdown
- Income analysis
- Risk identification

#### 8. Test Recommendations

Try: **"Give me recommendations to improve my finances"**

Expected:
- Personalized recommendations
- Action items
- Potential impact estimates

#### 9. Test Complex Queries

Try: **"I spent ₹1200 on groceries, ₹800 on Uber, and earned ₹3000 from freelance work. What's my total spending this week?"**

Expected:
- Multiple transactions added
- Summary of spending
- Updated analysis

#### 10. Test Query Capabilities

Try: **"Show my recent transactions"**

Expected: List of recent transactions with details

Try: **"What's my income variability?"**

Expected: Income analysis with variability percentage

#### 11. Test Profile Updates

Try: **"Set my employment type to gig worker"**

Expected:
- Profile updated
- Recommendations adjusted for gig workers
- Confirmation message

## 🎯 Sample Test Conversation

```
User: Hello!

AI: Hi! I'm your AI Financial Coach. I can help you:
- Track income and expenses
- Analyze spending patterns
- Set and monitor financial goals
- Provide personalized recommendations

How can I help you today?

---

User: Add expense of ₹500 for lunch

AI: ✓ Successfully added expense transaction: Food - ₹500

I've recorded your lunch expense. Keep tracking your daily expenses 
for better insights!

---

User: I earn ₹50000 monthly from my job

AI: ✓ Successfully added income stream: Main Job - ₹50,000 (monthly)

Great! I've recorded your primary income source. Your financial profile
is taking shape. Would you like to add any other income sources or 
start tracking more expenses?

---

User: What's my financial health?

AI: Based on your current data:

💚 Financial Health Score: 85/100 (Excellent)

📊 Key Metrics:
- Total Income: ₹50,000
- Total Expenses: ₹500
- Savings Rate: 99.0%

You're doing great! Your savings rate is excellent. Let's build on this
by setting some financial goals. Would you like to create a savings goal?

---

User: I want to save ₹100000 for emergency fund

AI: ✓ Successfully added financial goal: Emergency Fund - Target: ₹100,000

Excellent goal! An emergency fund is crucial for financial security.
Based on your current savings rate, here's what I recommend:

With ₹50,000 income and minimal expenses, you could save ₹10,000/month
and reach your goal in about 10 months!

Action items:
1. Automate ₹10,000 monthly transfer to savings
2. Keep tracking all expenses to maintain high savings rate
3. Build to 6 months of expenses (your target is good!)

Would you like me to help you create a more detailed savings plan?
```

## 🐛 Common Issues & Solutions

### Issue: "API key is required"
**Solution**: Open settings and add your OpenAI API key

### Issue: No response from agent
**Solution**: 
- Check browser console for errors
- Verify API key is valid
- Ensure you have OpenAI API credits

### Issue: Profile not updating
**Solution**:
- Refresh the page
- Check "Add Data" tab for changes
- View dashboard for updated analysis

### Issue: Slow responses
**Solution**: Normal - GPT-4 takes 2-5 seconds per response

### Issue: Rate limit error
**Solution**: Wait a few seconds between requests

## ✅ Feature Test Checklist

- [ ] Chat interface opens and closes
- [ ] Settings panel works
- [ ] API key saves to localStorage
- [ ] Basic conversation works
- [ ] Add transaction via chat
- [ ] Add income stream via chat
- [ ] Set financial goal via chat
- [ ] Get financial analysis
- [ ] Get recommendations
- [ ] View spending summary
- [ ] View income summary
- [ ] View goals progress
- [ ] View recent transactions
- [ ] Update profile settings
- [ ] Get health tips
- [ ] Dashboard updates after agent actions
- [ ] Multiple tools called in sequence
- [ ] Conversation context maintained
- [ ] Error handling works
- [ ] Quick actions work

## 📊 Testing Metrics

### Response Time
- Simple query: 2-3 seconds
- Analysis query: 3-5 seconds
- Multiple operations: 4-7 seconds

### Accuracy
- Transaction parsing: High (uses structured function calling)
- Natural language understanding: High (GPT-4)
- Context retention: Good (maintains conversation history)

### User Experience
- Conversational: Natural language interactions
- Intuitive: No need to remember exact commands
- Helpful: Provides context and explanations
- Proactive: Suggests next steps

## 🚀 Advanced Testing

### Test Multi-Step Operations

Try: **"I spent ₹2000 on rent, ₹500 on food, and ₹300 on transport today. Also, I earned ₹5000 from a freelance project. Can you tell me my net savings?"**

Expected: All transactions added, calculation provided

### Test Complex Analysis

Try: **"Analyze my spending patterns and tell me where I can save money"**

Expected: Detailed analysis with specific recommendations

### Test Goal Planning

Try: **"I want to buy a laptop for ₹80000 in 6 months. How much should I save monthly?"**

Expected: Goal created, calculation provided, action plan suggested

### Test Conversational Context

```
User: Add ₹500 for lunch
AI: [Confirms]

User: Actually, make that ₹600
AI: [Should update or clarify]

User: What did I just add?
AI: [Should remember and reference lunch expense]
```

## 📈 Performance Benchmarks

### Expected Performance
- Chat open/close: < 100ms
- Message send: < 1s
- API call: 2-5s
- Profile update: < 500ms
- Dashboard refresh: < 1s

### Load Testing
- Multiple consecutive messages: Should handle well
- Large transaction history: Should remain responsive
- Complex queries: May take longer (acceptable)

## 🎓 Learning from Tests

### What Works Well
✅ Natural language understanding
✅ Function calling accuracy
✅ Context maintenance
✅ Profile updates
✅ Dashboard integration

### Areas for Optimization
🔄 Response time (inherent to OpenAI API)
🔄 Cost per query (consider caching)
🔄 Conversation memory (limited history)
🔄 Error recovery (improve messaging)

## 🎉 Success Criteria

The AI agent is working correctly if:

1. **Understands intent**: Correctly interprets user requests
2. **Calls right tools**: Uses appropriate functions
3. **Updates profile**: Changes reflect in UI
4. **Provides insights**: Gives helpful analysis
5. **Maintains context**: Remembers conversation flow
6. **Handles errors**: Gracefully recovers from issues
7. **Responds naturally**: Conversational and helpful

---

## 📝 Test Results Template

```
Test Date: ___________
Tester: ___________
OpenAI Model: gpt-4-turbo-preview

Test Results:
- Chat Interface: ☐ Pass ☐ Fail
- Transaction Adding: ☐ Pass ☐ Fail
- Income Tracking: ☐ Pass ☐ Fail
- Goal Setting: ☐ Pass ☐ Fail
- Financial Analysis: ☐ Pass ☐ Fail
- Recommendations: ☐ Pass ☐ Fail
- Profile Updates: ☐ Pass ☐ Fail
- Context Retention: ☐ Pass ☐ Fail
- Error Handling: ☐ Pass ☐ Fail
- Performance: ☐ Acceptable ☐ Slow

Notes:
________________
________________
________________

Overall: ☐ Passed ☐ Failed
```

---

**Ready to test? Follow the steps above and enjoy conversing with your AI Financial Coach!** 🤖💰

