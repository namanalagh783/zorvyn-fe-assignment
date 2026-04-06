import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export function InsightsPanel() {
  const { getHighestSpendingCategory, getBiggestExpense, getCurrentMonthExpenses, getPreviousMonthExpenses, getCurrentMonthIncome, transactions } = useContext(AppContext);
  const highestSpending = getHighestSpendingCategory();
  const biggestExpense = getBiggestExpense();
  const currentMonthExpenses = getCurrentMonthExpenses();
  const previousMonthExpenses = getPreviousMonthExpenses();
  const currentMonthInc = getCurrentMonthIncome();

  const monthComparison = (
    ((currentMonthExpenses - previousMonthExpenses) / previousMonthExpenses) * 100
  ).toFixed(1);

  const avgTransaction = (transactions.reduce((sum, t) => sum + t.amount, 0) / transactions.length).toFixed(0);
  const totalTransactions = transactions.length;

  const avgDailySpend = (currentMonthExpenses / 30).toFixed(0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <p className="card-label mb-2">Highest Spending Category</p>
          <p className="card-value text-blue-600">{highestSpending?.name}</p>
          <p className="text-sm text-gray-600 mt-2">
            ₹{highestSpending?.value.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="card">
          <p className="card-label mb-2">Month-over-Month Comparison</p>
          <p className={`card-value ${monthComparison > 0 ? 'text-red-600' : 'text-green-600'}`}>
            {monthComparison > 0 ? '+' : ''}{monthComparison}%
          </p>
          <p className="text-sm text-gray-600 mt-2">
            {monthComparison > 0 ? 'Expenses increased' : 'Expenses decreased'} compared to last month
          </p>
        </div>

        <div className="card">
          <p className="card-label mb-2">Biggest Single Expense</p>
          <p className="card-value text-red-600">₹{biggestExpense?.amount.toLocaleString('en-IN')}</p>
          <p className="text-sm text-gray-600 mt-2">{biggestExpense?.description}</p>
        </div>

        <div className="card">
          <p className="card-label mb-2">Income vs Expense Ratio (Apr)</p>
          <p className="card-value text-green-600">
            {currentMonthInc > 0 ? ((currentMonthInc / currentMonthExpenses) * 100).toFixed(0) : 0}%
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Income: ₹{currentMonthInc.toLocaleString('en-IN')} | Expense: ₹{currentMonthExpenses.toLocaleString('en-IN')}
          </p>
        </div>

        <div className="card">
          <p className="card-label mb-2">Average Transaction</p>
          <p className="card-value text-gray-900">₹{avgTransaction.toLocaleString('en-IN')}</p>
          <p className="text-sm text-gray-600 mt-2">across {totalTransactions} transactions</p>
        </div>

        <div className="card">
          <p className="card-label mb-2">Average Daily Spend (Apr)</p>
          <p className="card-value text-blue-600">₹{avgDailySpend.toLocaleString('en-IN')}</p>
          <p className="text-sm text-gray-600 mt-2">based on current month expenses</p>
        </div>
      </div>
    </div>
  );
}
