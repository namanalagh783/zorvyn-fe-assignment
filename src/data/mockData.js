export const mockData = {
  transactions: [
    // February
    { id: 1, date: '2026-2-01', description: 'Salary Deposit', category: 'Salary', type: 'income', amount: 75000 },
    { id: 2, date: '2026-02-02', description: 'Amazon - Books', category: 'Shopping', type: 'expense', amount: 2150 },
    { id: 3, date: '2026-02-04', description: 'Uber - Office', category: 'Transport', type: 'expense', amount: 320 },
    { id: 4, date: '2026-02-05', description: 'Starbucks', category: 'Food', type: 'expense', amount: 450 },
    { id: 5, date: '2026-02-06', description: 'Freelance Project', category: 'Freelance', type: 'income', amount: 15000 },
    { id: 6, date: '2026-02-08', description: 'Netflix Subscription', category: 'Entertainment', type: 'expense', amount: 199 },
    { id: 7, date: '2026-02-10', description: 'Swiggy Food Order', category: 'Food', type: 'expense', amount: 680 },
    { id: 8, date: '2026-02-12', description: 'Electricity Bill', category: 'Utilities', type: 'expense', amount: 2400 },
    { id: 9, date: '2026-02-15', description: 'Zomato - Lunch', category: 'Food', type: 'expense', amount: 520 },
    { id: 10, date: '2026-02-18', description: 'Flight Tickets - Delhi', category: 'Shopping', type: 'expense', amount: 8500 },
    { id: 11, date: '2026-02-20', description: 'Water Bill', category: 'Utilities', type: 'expense', amount: 450 },
    { id: 12, date: '2026-02-22', description: 'Gym Membership', category: 'Entertainment', type: 'expense', amount: 1200 },
    { id: 13, date: '2026-02-25', description: 'Fuel - Petrol', category: 'Transport', type: 'expense', amount: 1800 },
    { id: 14, date: '2026-02-27', description: 'Dine Out - Taj', category: 'Food', type: 'expense', amount: 2800 },
    { id: 15, date: '2026-02-28', description: 'Freelance Project', category: 'Freelance', type: 'income', amount: 20000 },

    // March
    { id: 16, date: '2026-03-01', description: 'Salary Deposit', category: 'Salary', type: 'income', amount: 75000 },
    { id: 17, date: '2026-03-02', description: 'Phone Bill', category: 'Utilities', type: 'expense', amount: 599 },
    { id: 18, date: '2026-03-03', description: 'Cab - Airport', category: 'Transport', type: 'expense', amount: 950 },
    { id: 19, date: '2026-03-05', description: 'Bigbasket Groceries', category: 'Food', type: 'expense', amount: 3500 },
    { id: 20, date: '2026-03-07', description: 'Movie Tickets', category: 'Entertainment', type: 'expense', amount: 700 },
    { id: 21, date: '2026-03-09', description: 'Instagram Ads - Business', category: 'Shopping', type: 'expense', amount: 2000 },
    { id: 22, date: '2026-03-11', description: 'Doordash Food Order', category: 'Food', type: 'expense', amount: 1200 },
    { id: 23, date: '2026-03-13', description: 'Internet Bill', category: 'Utilities', type: 'expense', amount: 1200 },
    { id: 24, date: '2026-03-15', description: 'Freelance Project', category: 'Freelance', type: 'income', amount: 25000 },
    { id: 25, date: '2026-03-17', description: 'New Laptop', category: 'Shopping', type: 'expense', amount: 95000 },
    { id: 26, date: '2026-03-19', description: 'Hotel Booking', category: 'Shopping', type: 'expense', amount: 12000 },
    { id: 27, date: '2026-03-21', description: 'Yoga Classes', category: 'Entertainment', type: 'expense', amount: 2000 },
    { id: 28, date: '2026-03-23', description: 'Clothing - Myntra', category: 'Shopping', type: 'expense', amount: 4200 },
    { id: 29, date: '2026-03-25', description: 'Restaurant Bill', category: 'Food', type: 'expense', amount: 3500 },
  ],

  // Function to calculate balance over time
  getBalanceOverTime: function() {
    const months = [
      { date: 'Oct', balance: 125000 },
      { date: 'Nov', balance: 165000 },
      { date: 'Dec', balance: 210000 },
      { date: 'Jan', balance: 195000 },
      { date: 'Feb', balance: 245000 },
      { date: 'Mar', balance: 280000 },
      { date: 'Apr', balance: 310000 },
    ];
    return months;
  },

  // Function to get spending by category
  getSpendingByCategory: function() {
    const spending = {};

    this.transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        spending[t.category] = (spending[t.category] || 0) + t.amount;
      });

    return Object.entries(spending).map(([category, amount]) => ({
      name: category,
      value: amount,
    }));
  },

  // Function to get total balance
  getTotalBalance: function() {
    const income = this.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = this.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return income - expenses;
  },

  // Function to get total income
  getTotalIncome: function() {
    return this.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  },

  // Function to get total expenses
  getTotalExpenses: function() {
    return this.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  },

  // Function to get savings rate
  getSavingsRate: function() {
    const income = this.getTotalIncome();
    const expenses = this.getTotalExpenses();
    if (income === 0) return 0;
    return Math.round(((income - expenses) / income) * 100);
  },

  // Function to get current month expenses
  getCurrentMonthExpenses: function() {
    return this.transactions
      .filter(t => t.type === 'expense' && t.date.startsWith('2026-04'))
      .reduce((sum, t) => sum + t.amount, 0);
  },

  // Function to get previous month expenses
  getPreviousMonthExpenses: function() {
    return this.transactions
      .filter(t => t.type === 'expense' && t.date.startsWith('2026-03'))
      .reduce((sum, t) => sum + t.amount, 0);
  },

  // Function to get biggest expense
  getBiggestExpense: function() {
    const expenses = this.transactions.filter(t => t.type === 'expense');
    if (expenses.length === 0) return null;
    return expenses.reduce((max, t) => (t.amount > max.amount ? t : max));
  },

  // Function to get highest spending category
  getHighestSpendingCategory: function() {
    const spending = this.getSpendingByCategory();
    if (spending.length === 0) return null;
    return spending.reduce((max, c) => (c.value > max.value ? c : max));
  },
};
