import { useContext } from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import { AppContext } from '../../context/AppContext';

const CATEGORY_COLORS = {
  Shopping: '#6366F1',
  Food: '#F59E0B',
  Transport: '#10B981',
  Utilities: '#8B5CF6',
  Entertainment: '#EF4444',
};

const DEFAULT_COLOR = '#94A3B8';

const getCategoryColor = (categoryName) => CATEGORY_COLORS[categoryName] || DEFAULT_COLOR;

export function SpendingBreakdownChart() {
  const { getSpendingByCategory } = useContext(AppContext);
  const data = getSpendingByCategory();
  const legendPayload = data.map((item) => ({
    value: item.name,
    type: 'square',
    id: item.name,
    color: getCategoryColor(item.name),
  }));

  return (
    <div className="card col-span-2">
      <h3 className="page-title mb-4">Spending Breakdown</h3>
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="40%"
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getCategoryColor(entry.name)} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
          <Legend verticalAlign="bottom" height={36} payload={legendPayload} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
