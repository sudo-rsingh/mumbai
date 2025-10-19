# Quick Start Guide

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Recharts (for visualizations)
- Lucide React (for icons)
- Date-fns (for date formatting)

### 2. Run Development Server
```bash
npm run dev
```

The application will start at: **http://localhost:3000**

### 3. Build for Production
```bash
npm run build
npm start
```

## Using the Application

### Option 1: Try Sample Data (Recommended for First Time)

1. Open the application
2. Click **"Try Sample Data"** button
3. Explore the dashboard with pre-populated data
4. See AI-generated insights and recommendations

### Option 2: Add Your Own Data

1. Navigate to **"Add Data"** tab
2. Add transactions:
   - Select Income or Expense
   - Enter amount
   - Choose category
   - Add description (optional)
   - Set date
   - Mark if recurring

3. Add income streams:
   - Enter source (e.g., "Main Job", "Freelance")
   - Enter amount
   - Select frequency
   - Set reliability level

4. Set financial goals:
   - Enter goal name
   - Set target amount
   - Enter current progress
   - Set deadline
   - Choose priority

5. View your **Dashboard** to see:
   - Financial health score
   - Risk alerts
   - Spending patterns
   - Personalized recommendations

## Key Features to Try

### 1. Risk Detection
Add expenses that exceed income to trigger overspending alerts.

### 2. Pattern Recognition
Add multiple transactions in same category to see spending trends.

### 3. Gig Worker Support
- Set employment type to "Gig Worker" in Profile Settings
- Add irregular income streams
- Get specialized recommendations for variable income

### 4. Goal Tracking
Set financial goals and receive action plans to achieve them.

### 5. Data Export/Import
- **Export**: Save your data as JSON file
- **Import**: Load previously exported data

## Profile Customization

Navigate to **"Profile Settings"** tab:

1. **Employment Type**:
   - Full-time Employee
   - Part-time Employee
   - Gig Worker (special recommendations)
   - Informal Sector (tailored advice)
   - Self-employed
   - Mixed Income Sources

2. **Risk Tolerance**:
   - Conservative
   - Moderate
   - Aggressive

## Understanding the Dashboard

### Financial Health Score (0-100)
- **80-100**: Excellent financial health
- **60-79**: Good standing
- **40-59**: Fair, needs improvement
- **0-39**: Needs immediate attention

### Savings Rate
- **20%+**: Excellent
- **10-19%**: Good
- **0-9%**: Needs improvement
- **Negative**: Critical - spending exceeds income

### Months of Runway
How long you can sustain current expenses with current savings:
- **6+ months**: Excellent buffer
- **3-5 months**: Good emergency fund
- **0-2 months**: Build emergency fund urgently

### Risk Severity Levels
- 🔴 **Critical**: Immediate action required
- 🟠 **High**: Address within days
- 🟡 **Medium**: Address within weeks
- 🔵 **Low**: Monitor and plan

### Recommendation Priority
- 🔴 **Urgent**: Do immediately
- 🟠 **High**: Do this week
- 🟡 **Medium**: Do this month
- 🔵 **Low**: Plan for future

## Example Use Cases

### For Gig Workers (Uber, Food Delivery, Freelancers)
1. Set employment type to "Gig Worker"
2. Add income streams with "Irregular" frequency
3. Mark reliability as "Variable" or "Uncertain"
4. Get advice on:
   - Building larger emergency fund (6-12 months)
   - Budgeting based on minimum income
   - Managing income variability

### For Informal Sector Workers
1. Track daily/weekly cash income
2. Use simple categories
3. Get recommendations for:
   - Basic budgeting
   - Emergency fund building
   - Expense prioritization

### For Salaried Employees
1. Add consistent monthly salary
2. Track spending across categories
3. Get insights on:
   - Spending optimization
   - Savings strategies
   - Investment opportunities

## Tips for Best Results

1. **Regular Updates**: Add transactions weekly for accurate insights
2. **Honest Data**: Enter all expenses, even small ones
3. **Multiple Income Sources**: Add all income streams separately
4. **Set Realistic Goals**: Start with achievable targets
5. **Review Recommendations**: Check dashboard after each data entry
6. **Track Progress**: Export data monthly to track trends

## Privacy & Security

- ✅ All data stored in browser (LocalStorage)
- ✅ No server storage or external databases
- ✅ No data transmission to third parties
- ✅ Works completely offline after initial load
- ✅ Full data portability (export/import)
- ✅ One-click data deletion

## Troubleshooting

### Dashboard shows "No data"
- Add at least one transaction or income stream
- Click "Try Sample Data" to see example

### Analysis not updating
- Wait 2-3 seconds after adding data
- Refresh the page if needed
- Check browser console for errors

### Data not persisting
- Ensure browser allows localStorage
- Check if private/incognito mode is disabled
- Try exporting and importing data

### Charts not showing
- Ensure you have transactions in multiple categories
- Add more data points for better visualization

## Next Steps

After exploring:
1. Clear sample data from Profile Settings
2. Start adding your real financial data
3. Check dashboard daily/weekly
4. Follow the AI recommendations
5. Track your financial health score improvement
6. Export data regularly for backup

## Need Help?

- Check README.md for detailed documentation
- Review code in `lib/financialAgent.ts` for AI logic
- Examine `lib/types.ts` for data structures
- All components are in `components/` directory

---

**Remember**: This is an AI-powered tool for guidance. For professional financial advice, consult a qualified financial advisor.

Happy financial planning! 💰📊

