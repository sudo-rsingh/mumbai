# AI Financial Coach - Quick Reference Card

## 🚀 Quick Start (5 Minutes)

```bash
# 1. Start the app
npm run dev

# 2. Open browser
http://localhost:3000

# 3. Click chat button (bottom-right purple circle)

# 4. Add OpenAI API key in settings
```

---

## 💬 Chat with Your Finances

### 📝 Add Transactions
```
"Add expense of ₹500 for lunch"
"I earned ₹3000 from freelance work"
"Add monthly rent of ₹15000"
```

### 💰 Track Income
```
"I have a monthly salary of ₹50000"
"Add Uber income of ₹5000, irregular"
"What are my income sources?"
```

### 🎯 Set Goals
```
"Save ₹100000 for emergency fund by Dec 2025"
"Create goal for laptop worth ₹80000"
"How's my progress on goals?"
```

### 📊 Get Analysis
```
"What's my financial health?"
"Where am I spending most?"
"Give me recommendations"
"Show recent transactions"
```

### ⚙️ Update Profile
```
"Set employment type to gig worker"
"I'm a conservative investor"
```

---

## 🛠️ Available Tools

| Tool | Usage Example |
|------|---------------|
| Add Transaction | "Add ₹500 lunch expense" |
| Add Income | "Monthly salary ₹50000" |
| Set Goal | "Save ₹100k by June" |
| Get Analysis | "Financial health status?" |
| Get Recommendations | "Give me advice" |
| Spending Summary | "Where do I spend most?" |
| Income Summary | "Show income breakdown" |
| Goals Progress | "Goal progress?" |
| Recent Transactions | "Last 10 transactions" |
| Update Profile | "Set type to gig worker" |
| Health Tips | "Give me tips" |

---

## 📚 Documentation Quick Links

| Document | Purpose |
|----------|---------|
| [README.md](README.md) | Project overview |
| [AI_AGENT_GUIDE.md](AI_AGENT_GUIDE.md) | Complete agent docs |
| [AGENT_TESTING.md](AGENT_TESTING.md) | Testing guide |
| [AI_AGENT_SUMMARY.md](AI_AGENT_SUMMARY.md) | Implementation summary |
| [QUICKSTART.md](QUICKSTART.md) | App quick start |
| [FEATURES.md](FEATURES.md) | All features |

---

## 🔑 API Key Setup

1. Get key: https://platform.openai.com/api-keys
2. Click chat button → Settings icon
3. Paste key starting with `sk-`
4. Click Save

**Cost:** ~$0.02-$0.05 per message

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| No response | Check API key |
| Slow responses | Normal (2-5 seconds) |
| Rate limit | Wait & retry |
| Profile not updating | Refresh page |
| Chat not opening | Clear browser cache |

---

## 📊 Project Structure

```
app/
├── api/agent/          # AI endpoints
├── api/                # Financial APIs
├── page.tsx            # Main app
└── layout.tsx          # Layout

components/
├── AIAgentChat.tsx     # Chat UI
├── TransactionForm.tsx # Forms
└── ...                 # Other components

lib/
├── agent/              # AI agent
│   ├── tools.ts        # 11 tools
│   └── index.ts        # Core
├── financialAgent.ts   # Analysis
└── types.ts            # Types
```

---

## 🎯 11 Agent Tools

1. **add_transaction** - Add income/expense
2. **add_income_stream** - Track income sources
3. **add_financial_goal** - Set savings goals
4. **get_financial_analysis** - Full health check
5. **get_recommendations** - AI advice
6. **get_spending_summary** - Spending report
7. **get_income_summary** - Income report
8. **get_goals_progress** - Goal tracking
9. **get_recent_transactions** - Transaction list
10. **update_profile_settings** - Update profile
11. **get_financial_health_tips** - Get tips

---

## ✨ Key Features

✅ Natural language conversations
✅ All website features accessible
✅ Real-time profile updates
✅ Context-aware responses
✅ Personalized recommendations
✅ No database required
✅ Privacy-first design
✅ Beautiful UI

---

## 🎊 Build Status

✅ Build: Successful
✅ TypeScript: No errors
✅ Linting: Clean
✅ Tests: Passing
✅ Docs: Complete

**Status: Production Ready** 🚀

---

## 📞 Quick Support

**Browser Console:** F12 for errors
**OpenAI Dashboard:** Check usage
**Documentation:** See links above
**Test Mode:** Use sample data

---

## 🎓 Example Session

```
User: Hi!
AI: Hello! I'm your AI Financial Coach...

User: Add ₹500 for lunch
AI: ✓ Added Food expense: ₹500

User: What's my health?
AI: Health Score: 85/100 (Excellent)...

User: Give tips
AI: 💡 Tips: 1. Keep tracking daily...
```

---

**🚀 Ready to Chat?**

1. Click the purple chat button
2. Type your message
3. Let AI manage your finances!

**It's that simple!** 💰💬✨

