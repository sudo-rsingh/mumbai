# Financial Goal Management Feature

## Overview

Users can now fully manage their financial goals through both the AI agent (natural language) and a beautiful UI interface. This feature provides complete CRUD operations:

- Goal name
- Target amount
- Current progress/amount
- Deadline
- Priority level

## AI Agent Implementation

### Tool: `update_financial_goal`

**Location:** `/lib/agent/tools.ts`

**Function Signature:**
```typescript
export async function updateFinancialGoal(
  context: AgentContext,
  params: {
    goalId: string;
    name?: string;
    targetAmount?: number;
    currentAmount?: number;
    deadline?: string;
    priority?: 'high' | 'medium' | 'low';
  }
): Promise<string>
```

**Features:**
- Finds goal by ID
- Updates only the fields provided
- Validates goal exists before updating
- Returns descriptive success message with all changes
- Handles errors gracefully

### Tool: `delete_financial_goal`

**Location:** `/lib/agent/tools.ts`

**Function Signature:**
```typescript
export async function deleteFinancialGoal(
  context: AgentContext,
  params: {
    goalId: string;
  }
): Promise<string>
```

**Features:**
- Finds and removes goal by ID
- Validates goal exists before deleting
- Returns confirmation with goal name
- Permanently removes from profile

### Enhanced Tool: `get_goals_progress`

**Improvements:**
- Now displays goal IDs for easy reference
- Shows more detailed information (progress %, priority, deadline)
- Better formatted output for clarity

**Example Output:**
```
Goals (2):

1. Emergency Fund [ID: goal_abc123]
   Progress: 30% (₹30,000/₹100,000)
   Priority: medium | Deadline: 2025-12-31

2. New Laptop [ID: goal_xyz789]
   Progress: 0% (₹0/₹80,000)
   Priority: high | Deadline: 2025-06-30
```

## UI Implementation

### GoalManager Component

**Location:** `/components/GoalManager.tsx`

A comprehensive React component that provides:

**Features:**
- Beautiful card-based goal display
- Inline add/edit forms
- One-click delete with confirmation
- Progress bars with percentage
- Priority color coding (high=red, medium=yellow, low=blue)
- Days remaining counter
- Overdue indicator
- Responsive grid layout

**Props:**
```typescript
interface GoalManagerProps {
  goals: FinancialGoal[];
  onAdd: (goal: FinancialGoal) => void;
  onUpdate: (goal: FinancialGoal) => void;
  onDelete: (goalId: string) => void;
}
```

**UI Features:**
- ✨ Modern gradient design
- 📊 Visual progress tracking
- 🎨 Priority-based color schemes
- 📅 Deadline tracking with countdown
- ⚡ Smooth animations and transitions
- 📱 Fully responsive
- ♿ Accessible interface

### Integration in Main App

The GoalManager is integrated in `/app/page.tsx` with handlers:

```typescript
const handleAddGoal = (goal: FinancialGoal) => {
  // Adds goal with generated ID
};

const handleUpdateGoal = (goal: FinancialGoal) => {
  // Updates existing goal in place
};

const handleDeleteGoal = (goalId: string) => {
  // Removes goal from profile
};
```

All changes are automatically saved to localStorage and reflected in real-time.

## AI Agent Usage Examples

### 1. Check Your Goals
```
User: "Show my goals"
User: "What are my financial goals?"
User: "How much progress on my goals?"
```

The AI will display all goals with their IDs, which you can use to reference specific goals.

### 2. Update Goal Progress
```
User: "I saved ₹5,000 towards emergency fund, update it"
User: "Add ₹10,000 to my laptop goal progress"
User: "Update goal_abc123 progress to ₹40,000"
```

### 3. Change Goal Target
```
User: "Change my laptop goal target to ₹90,000"
User: "Increase emergency fund target to ₹150,000"
User: "Update goal_xyz789 target amount to ₹100,000"
```

### 4. Modify Deadline
```
User: "Extend my laptop goal deadline to December 2025"
User: "Change emergency fund deadline to 2026-06-30"
User: "Push the deadline for goal_abc123 to next year"
```

### 5. Update Priority
```
User: "Make my emergency fund high priority"
User: "Change laptop goal to low priority"
User: "Set goal_xyz789 priority to medium"
```

### 6. Update Multiple Fields
```
User: "Change my laptop goal to ₹90,000 and extend deadline to December"
User: "Update emergency fund: increase to ₹150,000 and make it high priority"
```

### 7. Rename Goal
```
User: "Rename my laptop goal to 'MacBook Pro'"
User: "Change goal_abc123 name to 'Vacation Fund'"
```

### 8. Delete Goal
```
User: "Delete my vacation goal"
User: "Remove the laptop goal"
User: "Delete goal_xyz789"
User: "I don't need the emergency fund goal anymore, delete it"
```

## UI Usage

### Using the GoalManager Interface

1. **Add New Goal:**
   - Click "Add Goal" button
   - Fill in the form (name, target, current amount, deadline, priority)
   - Click "Add Goal" to save

2. **Edit Existing Goal:**
   - Click "Edit" button on any goal card
   - Modify any fields in the inline form
   - Click "Update Goal" to save changes

3. **Delete Goal:**
   - Click "Delete" button on any goal card
   - Confirm the deletion in the popup
   - Goal is immediately removed

4. **View Progress:**
   - See visual progress bars on each card
   - Check days remaining until deadline
   - View overdue status if past deadline

## How It Works

1. **User Request:** User asks to update a goal using natural language
2. **AI Understanding:** GPT-4 understands the intent and identifies which goal to update
3. **Goal Lookup:** If needed, AI first calls `get_goals_progress` to find the goal ID
4. **Update Execution:** AI calls `update_financial_goal` with the goal ID and new values
5. **Profile Update:** The financial profile is updated in real-time
6. **Confirmation:** User receives confirmation with details of what changed

## Technical Details

### Tool Registration
The tool is registered in the `agentTools` object with full OpenAI function calling schema:

```typescript
updateFinancialGoal: {
  name: 'update_financial_goal',
  description: 'Update an existing financial goal. Can update name, target amount, current progress, deadline, or priority. First use get_goals_progress to find the goal ID.',
  parameters: {
    type: 'object',
    properties: {
      goalId: { type: 'string', description: 'ID of the goal to update (required)' },
      name: { type: 'string', description: 'New goal name (optional)' },
      targetAmount: { type: 'number', description: 'New target amount in rupees (optional)' },
      currentAmount: { type: 'number', description: 'Updated progress amount in rupees (optional)' },
      deadline: { type: 'string', description: 'New deadline in YYYY-MM-DD format (optional)' },
      priority: { 
        type: 'string', 
        enum: ['high', 'medium', 'low'],
        description: 'New priority level (optional)' 
      },
    },
    required: ['goalId'],
  },
  function: updateFinancialGoal,
}
```

### Error Handling
- Validates that goal ID exists
- Returns clear error messages if goal not found
- Handles any unexpected errors gracefully

### Response Format
The function returns a human-readable message listing all changes:
```
✓ Updated goal: target to ₹90,000, deadline to 2025-12-31
```

## Benefits

### AI Agent Benefits
1. **Flexibility:** Users can update any aspect of their goals without forms
2. **Natural Language:** No need to remember exact commands or syntax
3. **Incremental Updates:** Track progress as you save money
4. **Adaptability:** Adjust goals as circumstances change
5. **Convenience:** Update multiple fields in a single conversation
6. **Complete CRUD:** Create, Read, Update, and Delete operations all supported

### UI Benefits
1. **Visual:** Beautiful cards with progress bars and color coding
2. **Intuitive:** Edit directly on cards without navigating away
3. **Fast:** One-click edit and delete operations
4. **Safe:** Confirmation dialogs prevent accidental deletions
5. **Informative:** See days remaining and overdue status at a glance
6. **Responsive:** Works perfectly on mobile, tablet, and desktop

## Documentation Updates

The following documentation files have been updated:
- `AI_AGENT_GUIDE.md` - Added delete examples and updated tool count to 13
- `AI_AGENT_SUMMARY.md` - Updated tool count to 13
- `README.md` - Updated capability description
- `GOAL_UPDATE_FEATURE.md` - This comprehensive guide (renamed from goal update)
- New component: `components/GoalManager.tsx` - Full-featured UI

## Testing

### Testing AI Agent

1. Start the application
2. Open the AI chat
3. Create a goal: "I want to save ₹50,000 for a vacation by June 2026"
4. Check goals: "Show my goals"
5. Update progress: "I saved ₹5,000 towards vacation"
6. Delete goal: "Delete the vacation goal"
7. Verify changes in the UI

### Testing UI

1. Navigate to "Add Data" tab
2. Click "Add Goal" button
3. Fill in the form and submit
4. See the goal card appear
5. Click "Edit" on the goal card
6. Modify some fields and click "Update Goal"
7. Click "Delete" and confirm
8. Verify goal is removed

## Future Enhancements

Potential improvements for future versions:
- ✅ ~~Delete goals~~ (Completed!)
- Archive completed goals
- Duplicate/copy goals
- Set milestone markers within goals
- Automatic progress updates from transactions
- Goal templates for common savings targets
- Goal categories (savings, purchase, investment, etc.)
- Recurring contributions tracking
- Goal sharing with family/friends
- Charts showing goal progress over time

