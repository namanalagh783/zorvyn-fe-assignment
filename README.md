# Finance Dashboard

A clean, minimal finance dashboard for tracking financial activity, exploring transactions, and understanding spending patterns. Built with React and Tailwind CSS.

**Live Demo:** [[https://zorvyn-fe-assignment-umber.vercel.app/](https://zorvyn-fe-assignment-umber.vercel.app/)]  
**Repository:** [[https://github.com/namanalagh783/zorvyn-fe-assignment](https://github.com/namanalagh783/zorvyn-fe-assignment)]

---

## Overview

The goal was to build something that feels like a real product — data-focused, readable, and intuitive — rather than a flashy UI with unnecessary decoration. Design decisions were kept intentionally simple: neutral colors, consistent spacing, and clear typography so the financial data stays front and center.

---

## Tech Stack

- **React** (Vite)
- **Tailwind CSS** — utility-first styling
- **Recharts** — charts and data visualization
- **React Router DOM** — client-side routing
- **React Context API** — global state management
- **localStorage** — data persistence across sessions

---

## Features

### Dashboard
- Summary cards showing Total Balance, Total Income, Total Expenses, and Savings Rate
- Balance Trend line chart across the last 6 months
- Spending Breakdown donut chart by category

### Transactions
- Full transaction list with Date, Description, Category, Type, and Amount
- Search by description
- Filter by category and transaction type (Income / Expense)
- Sort by date or amount
- Income shown in green, expenses in red
- Admin can add new transactions and edit existing ones with a pre-populated form

### Insights
- Highest spending category with total amount
- Month-over-month expense comparison
- Biggest single expense
- Income vs Expense ratio for the current month
- Average transaction value

### Role Based UI
A role switcher in the topbar lets you toggle between two roles:

| Role | Access |
|------|--------|
| Viewer | Read-only. Can view all data but no add/edit controls are shown. |
| Admin | Full access. Can add new transactions and edit existing ones. |

This simulates a scenario where you might share your dashboard with someone (e.g. a financial advisor) without giving them edit access. No backend or authentication is required — role is managed via React Context.

### Responsiveness
- Sidebar collapses to a hamburger menu on mobile
- Summary cards stack vertically on small screens
- Charts adapt using Recharts ResponsiveContainer
- Transaction table scrolls horizontally on mobile

---

## State Management

Managed via React Context API with two contexts:

- **AppContext** — holds the transactions array, active filters, and sort state. All pages derive their data from this single source of truth, so adding or editing a transaction instantly reflects across the dashboard, insights, and transactions table.
- **RoleContext** — holds the current active role and controls conditional rendering of admin-only UI elements.

localStorage is used to persist transactions across page refreshes. On load, the app checks localStorage first and falls back to mock data if nothing is stored.

---

## Mock Data

Located in `src/data/mockData.js`. Contains 25+ realistic transactions across 6 months with categories including Food, Transport, Shopping, Utilities, Entertainment, Salary, and Freelance. All amounts are in INR (₹).

---

## Design Decisions

- **No gradients, no glassmorphism, no decorative shadows** — cards use a simple white background with a 1px gray border
- **5 color palette** — off-white background, white cards, one blue accent, green for income, red for expenses
- **Font:** Inter — clean and readable at all sizes
- Inspired by Stripe Dashboard — structured, professional, and data-first

---

## Setup Instructions

```bash
# Clone the repository
git clone <repo-url>
cd finance-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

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