# Finance Dashboard

A clean, minimal finance dashboard built with React and Tailwind CSS. Designed to help users track financial activity, explore transactions, and understand spending patterns.

---

## Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **Recharts** (for charts)
- **React Context API** (state management)

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   ├── Topbar.jsx
│   │   └── Layout.jsx
│   ├── dashboard/
│   │   ├── SummaryCard.jsx
│   │   ├── BalanceTrendChart.jsx
│   │   └── SpendingBreakdownChart.jsx
│   ├── transactions/
│   │   ├── TransactionTable.jsx
│   │   ├── TransactionFilters.jsx
│   │   └── AddTransactionModal.jsx
│   └── insights/
│       └── InsightsPanel.jsx
├── context/
│   ├── AppContext.jsx
│   └── RoleContext.jsx
├── data/
│   └── mockData.js
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   └── Insights.jsx
├── App.jsx
└── main.jsx
```

---

## Design System

**Philosophy:** Data-first, minimal, no decorative elements. Inspired by Stripe Dashboard.

### Colors
- Background: `#F9FAFB`
- Card background: `#FFFFFF`
- Card border: `1px solid #E5E7EB`
- Primary accent: `#2563EB`
- Body text: `#111827`
- Muted / label text: `#6B7280`
- Income green: `#16A34A`
- Expense red: `#DC2626`

### Typography
- Font: Inter (Google Fonts)
- Page titles: `text-xl font-semibold text-gray-900`
- Card labels: `text-sm text-gray-500`
- Card values: `text-2xl font-semibold text-gray-900`

### Cards
- White background, `rounded-xl`, `border border-gray-200`
- No box shadows, no gradients, no glassmorphism
- Consistent `p-5` padding

---

## Pages and Features

### 1. Dashboard (`/`)
- **Summary Cards Row:** Total Balance, Total Income, Total Expenses, Savings Rate
- **Balance Trend Chart:** Line chart showing balance over the last 6 months (Recharts `LineChart`)
- **Spending Breakdown Chart:** Donut/Pie chart showing spending by category (Recharts `PieChart`)
- All data sourced from `mockData.js`

### 2. Transactions (`/transactions`)
- Table showing: Date, Description, Category, Type (Income/Expense), Amount
- Income amounts in green, expense amounts in red
- **Search:** Filter by description keyword
- **Filter:** By category (dropdown) and by type (Income / Expense)
- **Sort:** By date or amount (ascending/descending)
- **Admin only:** "Add Transaction" button opens a modal form to add a new transaction
- **Admin only:** Edit icon on each row to edit a transaction inline or via modal
- Empty state UI when no transactions match filters

### 3. Insights (`/insights`)
- Highest spending category (with amount)
- Month-over-month comparison (current vs previous month expenses)
- Biggest single expense
- Income vs Expense ratio for current month
- Simple text-based insight cards, clean layout

---

## Role Based UI

A **Role Switcher dropdown** in the Topbar lets users toggle between:

| Role   | Permissions                                      |
|--------|--------------------------------------------------|
| Viewer | Read-only. Can view dashboard, transactions, insights. No add/edit controls visible. |
| Admin  | Full access. Can add new transactions, edit existing ones. |

- Role is stored in React Context
- No backend or authentication required
- UI elements conditionally render based on active role

---

## State Management

Managed via **React Context API** with two contexts:

- `AppContext` — holds transactions array, filter state, sort state
- `RoleContext` — holds current active role (viewer / admin)

Actions:
- Add transaction
- Edit transaction
- Set filters (category, type, search query)
- Set sort (field, direction)
- Switch role

---

## Mock Data

Located in `src/data/mockData.js`. Contains:
- ~25 realistic transactions across 6 months
- Categories: Food, Transport, Shopping, Utilities, Entertainment, Salary, Freelance
- Mix of income and expense types
- Realistic amounts in INR (₹)

---

## Responsive Design

- Sidebar collapses to bottom nav or hamburger on mobile
- Summary cards stack vertically on small screens
- Charts resize using Recharts `ResponsiveContainer`
- Transaction table scrolls horizontally on mobile

---

## Optional Enhancements (if time permits)
- [ ] Dark mode toggle
- [ ] LocalStorage persistence for transactions
- [ ] CSV export for transactions

---

## Setup Instructions

```bash
# Clone the repo
git clone <repo-url>
cd finance-dashboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Approach

The goal was to keep the UI clean and data-focused rather than decorative. Layouts were kept grid-based and consistent. State is intentionally simple — no Redux or Zustand needed at this scale, Context API is sufficient and keeps the code readable. Mock data was designed to produce meaningful insights rather than random numbers.