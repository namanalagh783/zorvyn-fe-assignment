import { useContext } from 'react';
import { Wallet, TrendingUp, TrendingDown, PieChart } from 'lucide-react';
import { SummaryCard } from '../components/dashboard/SummaryCard';
import { BalanceTrendChart } from '../components/dashboard/BalanceTrendChart';
import { SpendingBreakdownChart } from '../components/dashboard/SpendingBreakdownChart';
import { AppContext } from '../context/AppContext';

export function Dashboard() {
  const { getTotalBalance, getTotalIncome, getTotalExpenses, getSavingsRate } = useContext(AppContext);
  const totalBalance = getTotalBalance();
  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();
  const savingsRate = getSavingsRate();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="page-title mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <SummaryCard label="Total Balance" value={totalBalance} icon={<Wallet className="w-5 h-5" />} color="text-blue-600" />
          <SummaryCard label="Total Income" value={totalIncome} icon={<TrendingUp className="w-5 h-5" />} color="text-green-600" />
          <SummaryCard label="Total Expenses" value={totalExpenses} icon={<TrendingDown className="w-5 h-5" />} color="text-red-600" />
          <SummaryCard label="Savings Rate" value={savingsRate} icon={<PieChart className="w-5 h-5" />} color="text-blue-600" isPercentage />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
    </div>
  );
}
