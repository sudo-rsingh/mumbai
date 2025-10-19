# Goal-Asset Linking Feature Guide

## Overview

The Goal-Asset Linking feature allows you to connect your financial goals to specific assets as funding sources. This powerful feature helps you:

- **Visualize** how your existing assets can fund your goals
- **Plan** asset liquidation strategies for major purchases
- **Track** funding progress from multiple sources
- **Optimize** asset allocation across different goals

---

## Key Features

### 1. Three Funding Strategies

When creating or editing a goal, you can choose how to fund it:

#### 🆕 **Save New Money**
- Fund the goal from future income and savings
- No assets linked
- Default strategy for traditional savings goals
- Best for: Emergency funds, long-term savings

#### 💰 **Liquidate Asset**
- Sell existing investments to fund the goal
- Link one or more assets that will be liquidated
- Shows if you have enough to fully fund the goal
- Best for: Major purchases, down payments, immediate needs

#### 🔄 **Mixed Approach**
- Combination of asset liquidation and new savings
- Link assets that will contribute partially
- Plan to save the remaining amount
- Best for: Large goals where assets cover part of the cost

### 2. Asset Allocation Tracking

The system automatically tracks:
- **Total Asset Value**: Current market value of linked assets
- **Allocated Amount**: How much of each asset is committed to goals
- **Available Balance**: Remaining asset value not yet allocated
- **Funding Status**: Whether goals are fully funded or have shortfalls

### 3. Intelligent Recommendations

The AI agent can provide:
- **Asset allocation suggestions** for specific goals
- **Optimal asset-goal pairings** based on availability
- **Shortfall warnings** when assets don't cover the target
- **Utilization reports** showing how assets are distributed

---

## How to Use

### Creating a Goal with Asset Linking

1. **Navigate to Add Data Tab**
   - Click "Add Data" in the main navigation

2. **Open Goal Manager**
   - Click "Add New Goal" button

3. **Fill Basic Information**
   ```
   Goal Name: New Car
   Target Amount: ₹500,000
   Current Amount: ₹50,000
   Deadline: 2025-12-31
   Priority: High
   ```

4. **Choose Funding Strategy**
   - Select one of three radio options:
     - ✅ Save New Money
     - 💰 Liquidate Asset
     - 🔄 Mixed Approach

5. **Link Assets** (if not "Save New Money")
   - Browse available assets
   - Check boxes next to assets to link
   - View available amount for each asset
   - See real-time funding status

6. **Funding Status Indicator**
   - ✓ **Green**: Fully funded! Assets cover the target
   - ⚠️ **Orange**: Shortfall detected, need more funding

7. **Submit**
   - Click "Add Goal" or "Update Goal"

### Editing Goal Asset Links

1. **Find Your Goal**
   - In Goal Manager or Dashboard

2. **Click Edit Button** (pencil icon)

3. **Modify Asset Links**
   - Change funding strategy
   - Add/remove linked assets
   - View updated funding status

4. **Save Changes**

### Viewing Funding Progress

#### In Dashboard
- Shows all goals with their funding status
- Color-coded priority indicators
- Linked assets displayed for each goal
- Funding percentage and shortfall amounts

#### Key Metrics Shown:
- **Progress Bar**: Current savings vs target
- **Linked Assets**: List of funding sources with values
- **Total Available**: Sum of all linked asset values
- **Shortfall**: Amount still needed (if any)
- **Funding Status**: Fully Funded / Partially Funded / Unfunded

---

## AI Agent Capabilities

### New AI Commands

#### 1. Link Assets to Goal
```
"Link my mutual funds to my car purchase goal"
"Use my stocks to fund my vacation goal"
"Connect my fixed deposit to emergency fund goal"
```

The AI will:
- Find the specified goal and assets
- Validate asset availability
- Link them with chosen strategy
- Show funding status and shortfall (if any)

#### 2. Get Allocation Recommendations
```
"Show me asset allocation recommendations"
"Which assets should I use for my house down payment goal?"
"Give me recommendations for funding my education goal"
```

The AI provides:
- Overall asset utilization report
- Specific recommendations for a goal
- Best assets to link based on availability
- Warnings about over-allocation

#### 3. Create Goal with Funding
```
"Add a goal for a new laptop worth 80000, funded by liquidating my stocks, deadline in 3 months, high priority"
```

The AI can:
- Create goal with all parameters
- Link specified assets immediately
- Report funding sufficiency

#### 4. Update Goal Funding
```
"Update my car goal to use mixed strategy with bonds and mutual funds"
"Change my vacation goal funding to liquidate crypto assets"
```

### Available AI Tools

| Tool Name | Purpose | Parameters |
|-----------|---------|------------|
| `add_financial_goal` | Create new goal | name, targetAmount, deadline, priority, fundingSourceIds, allocationStrategy |
| `update_financial_goal` | Modify existing goal | goalId, (any field to update) |
| `link_assets_to_goal` | Link assets to goal | goalId, assetIds, allocationStrategy |
| `get_asset_allocation_recommendations` | Get allocation advice | goalId (optional) |
| `get_net_worth` | View all assets | - |
| `get_goals_progress` | View all goals | - |

---

## UI Components

### GoalManager Component
**Location**: `components/GoalManager.tsx`

**Features**:
- Add/Edit/Delete goals
- Asset linking interface
- Funding strategy selection
- Real-time validation
- Allocation warnings

**Props**:
```typescript
{
  goals: FinancialGoal[];
  assets: Asset[];
  onAdd: (goal: FinancialGoal) => void;
  onUpdate: (goal: FinancialGoal) => void;
  onDelete: (goalId: string) => void;
}
```

### GoalsFundingProgress Component
**Location**: `components/GoalsFundingProgress.tsx`

**Features**:
- Dashboard display of all goals
- Funding status visualization
- Linked assets breakdown
- Summary statistics

**Props**:
```typescript
{
  goals: FinancialGoal[];
  assets: Asset[];
}
```

---

## Data Structure

### FinancialGoal Interface
```typescript
interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  priority: 'high' | 'medium' | 'low';
  fundingSourceIds?: string[];        // IDs of linked assets
  allocationStrategy?: 'save-new' | 'liquidate-asset' | 'mixed';
}
```

### Asset Interface
```typescript
interface Asset {
  id: string;
  name: string;
  type: 'stocks' | 'mutual-funds' | 'real-estate' | 'gold' | 
        'crypto' | 'fixed-deposit' | 'ppf' | 'bonds' | 'other';
  currentValue: number;
  purchaseValue?: number;
  purchaseDate?: string;
  notes?: string;
}
```

---

## Best Practices

### 1. Asset Selection
- ✅ **Do**: Link liquid assets (stocks, mutual funds) for short-term goals
- ✅ **Do**: Use mixed strategy for large goals
- ✅ **Do**: Keep emergency funds in save-new mode
- ❌ **Don't**: Over-allocate a single asset to multiple goals
- ❌ **Don't**: Link illiquid assets (real estate) to immediate needs

### 2. Funding Strategies
- **Save New Money**: Best for goals >1 year away
- **Liquidate Asset**: Use for goals <6 months away with sufficient assets
- **Mixed Approach**: Ideal for goals 6-12 months away

### 3. Monitoring
- Review funding status monthly
- Update asset values regularly
- Adjust allocations as goals approach deadlines
- Use AI recommendations for optimization

### 4. Risk Management
- Don't allocate 100% of assets to goals
- Keep buffer for emergencies
- Diversify funding sources across goals
- Consider tax implications of liquidation

---

## Examples

### Example 1: House Down Payment
```
Goal: House Down Payment
Target: ₹2,000,000
Strategy: Liquidate Asset
Linked Assets:
  - Equity Portfolio: ₹1,500,000
  - Fixed Deposits: ₹500,000
Status: ✓ Fully Funded
```

### Example 2: Education Fund
```
Goal: MBA Education
Target: ₹1,500,000
Current: ₹200,000
Strategy: Mixed Approach
Linked Assets:
  - Mutual Funds: ₹800,000
Status: ⚠ Shortfall of ₹500,000
Plan: Save ₹50,000/month for 10 months
```

### Example 3: Emergency Fund
```
Goal: Emergency Fund
Target: ₹300,000
Current: ₹150,000
Strategy: Save New Money
Linked Assets: None
Status: 50% Progress
Plan: Monthly savings from salary
```

---

## Troubleshooting

### Issue: Can't see assets in goal form
**Solution**: Add assets to your wealth tracker first

### Issue: Funding status shows shortfall
**Solution**: 
- Add more assets to the goal
- Switch to mixed strategy
- Increase target timeline
- Save additional money

### Issue: Asset shows as unavailable
**Solution**: Asset might be fully allocated to other goals. Check allocation recommendations.

### Issue: AI can't find goal/asset
**Solution**: 
- Use `get_goals_progress` to find goal IDs
- Use `get_net_worth` to find asset IDs
- Provide correct IDs to AI commands

---

## Technical Implementation

### Files Modified
1. `lib/types.ts` - Added funding fields to FinancialGoal
2. `lib/agent/tools.ts` - Added 2 new AI tools
3. `components/GoalManager.tsx` - Enhanced with asset linking UI
4. `components/GoalsFundingProgress.tsx` - New dashboard component
5. `app/page.tsx` - Integrated funding progress display
6. `lib/storage.ts` - Migration for existing profiles

### API Endpoints
No new endpoints required. All functionality uses existing infrastructure.

### State Management
Asset-goal relationships stored in goal objects as `fundingSourceIds` array.

---

## Future Enhancements

Potential improvements (not yet implemented):
- 📊 Historical funding progress tracking
- 📈 Tax optimization suggestions
- 🔔 Notifications when funding becomes available
- 📉 Risk analysis for asset liquidation timing
- 🎯 Auto-rebalancing suggestions
- 💡 Machine learning for optimal asset-goal pairing

---

## Support

For issues or questions:
1. Check this guide first
2. Review AI Agent Guide for AI-specific features
3. Examine component code for advanced customization
4. Test with sample data to understand behavior

---

## Version History

- **v1.0** (Current): Initial release
  - Three funding strategies
  - Asset linking in UI
  - AI agent integration
  - Dashboard visualization
  - Allocation recommendations

---

**Created**: October 2025  
**Last Updated**: October 2025  
**Author**: Mumbai Financial Coach AI System


