import { createContext, useState } from 'react';
import { mockData } from '../data/mockData';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(mockData.transactions);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    type: '',
  });
  const [sort, setSort] = useState({
    field: 'date',
    direction: 'desc',
  });

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
    };
    setTransactions([...transactions, newTransaction]);
  };

  const editTransaction = (id, updatedTransaction) => {
    setTransactions(
      transactions.map(t => (t.id === id ? { ...t, ...updatedTransaction } : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const getFilteredTransactions = () => {
    let filtered = transactions;

    if (filters.search) {
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.category) {
      filtered = filtered.filter(t => t.category === filters.category);
    }

    if (filters.type) {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    // Sort
    filtered = filtered.sort((a, b) => {
      let aVal = a[sort.field];
      let bVal = b[sort.field];

      if (sort.field === 'amount') {
        aVal = parseFloat(aVal);
        bVal = parseFloat(bVal);
      } else if (sort.field === 'date') {
        aVal = new Date(aVal);
        bVal = new Date(bVal);
      }

      if (sort.direction === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return filtered;
  };

  const getTotalIncome = () => {
    return transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalExpenses = () => {
    return transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getTotalBalance = () => {
    return getTotalIncome() - getTotalExpenses();
  };

  const getSavingsRate = () => {
    const income = getTotalIncome();
    if (income === 0) return 0;
    return Math.round(((income - getTotalExpenses()) / income) * 100);
  };

  const getSpendingByCategory = () => {
    const spending = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        spending[t.category] = (spending[t.category] || 0) + t.amount;
      });
    return Object.entries(spending).map(([category, amount]) => ({
      name: category,
      value: amount,
    }));
  };

  const getHighestSpendingCategory = () => {
    const spending = getSpendingByCategory();
    if (spending.length === 0) return null;
    return spending.reduce((max, c) => (c.value > max.value ? c : max));
  };

  const getBiggestExpense = () => {
    const expenses = transactions.filter(t => t.type === 'expense');
    if (expenses.length === 0) return null;
    return expenses.reduce((max, t) => (t.amount > max.amount ? t : max));
  };

  const getCurrentMonthExpenses = () => {
    return transactions
      .filter(t => t.type === 'expense' && t.date.startsWith('2026-04'))
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getPreviousMonthExpenses = () => {
    return transactions
      .filter(t => t.type === 'expense' && t.date.startsWith('2026-03'))
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getCurrentMonthIncome = () => {
    return transactions
      .filter(t => t.type === 'income' && t.date.startsWith('2026-04'))
      .reduce((sum, t) => sum + t.amount, 0);
  };

  return (
    <AppContext.Provider
      value={{
        transactions,
        filters,
        setFilters,
        sort,
        setSort,
        addTransaction,
        editTransaction,
        deleteTransaction,
        getFilteredTransactions,
        getTotalIncome,
        getTotalExpenses,
        getTotalBalance,
        getSavingsRate,
        getSpendingByCategory,
        getHighestSpendingCategory,
        getBiggestExpense,
        getCurrentMonthExpenses,
        getPreviousMonthExpenses,
        getCurrentMonthIncome,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
