# Finance Dashboard

A clean, minimal finance dashboard for tracking financial activity, exploring transactions, and understanding spending patterns. Built with React and Tailwind CSS.

**Live Demo:** [[https://zorvyn-fe-assignment-umber.vercel.app/](https://zorvyn-fe-assignment-umber.vercel.app/)]  
**Repository:** [[https://github.com/namanalagh783/zorvyn-fe-assignment](https://github.com/namanalagh783/zorvyn-fe-assignment)]

---

## Overview

I wanted this to feel like something you'd actually use — not a demo project with flashy colors and decorative elements. The layout is straightforward, the data is easy to read, and the interactions are predictable. Financial information works best when it's presented clearly, so most of the design decisions were about getting out of the way and letting the numbers speak.

The project covers a full dashboard view, a transaction explorer with filtering and search, an insights section that surfaces useful patterns, and a role-based UI that simulates viewer and admin access.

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
A role switcher in the topbar lets you toggle between Viewer and Admin:

| Role | Access |
|------|--------|
| Viewer | Read-only. Can view all data but no add/edit controls are visible. |
| Admin | Full access. Can add new transactions and edit existing ones. |

The idea is that you might want to share your dashboard with someone — a family member or financial advisor — without giving them the ability to modify your data. Role state is managed via React Context, no backend or auth required.

### Responsiveness
- Sidebar collapses to a hamburger menu on mobile
- Summary cards stack vertically on small screens
- Charts adapt using Recharts ResponsiveContainer
- Transaction table scrolls horizontally on mobile

---

## State Management

Two React contexts handle all application state:

**AppContext** holds the transactions array, active filters, and sort preferences. Every page reads from this single source, so adding or editing a transaction immediately reflects across the dashboard summary cards, charts, insights, and transaction table without any manual syncing.

**RoleContext** holds the current active role and drives conditional rendering of admin-only UI elements throughout the app.

Transactions are persisted to localStorage so data survives page refreshes. On load, the app reads from localStorage first and falls back to the default mock data if nothing is stored yet.

---

## Mock Data

Located in `src/data/mockData.js`. Contains 25+ realistic transactions spread across 6 months, covering categories like Food, Transport, Shopping, Utilities, Entertainment, Salary, and Freelance. All amounts are in INR (₹).

---

## Approach

I kept the visual design intentionally restrained — white cards with a subtle border, an off-white background, and a single blue accent color. Green and red are reserved for income and expenses respectively so the type of transaction is always immediately obvious. No gradients, no heavy shadows, nothing that competes with the data itself. The overall feel is loosely inspired by how Stripe presents financial information in their dashboard.

For state, Context API felt like the right fit here. The app isn't large enough to justify Redux or Zustand, and a well-structured context gives you the same benefits — shared state, clean separation — without the overhead.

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