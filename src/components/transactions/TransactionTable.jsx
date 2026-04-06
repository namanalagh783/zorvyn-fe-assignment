import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { RoleContext } from '../../context/RoleContext';

export function TransactionTable({ onEditOpen }) {
  const { getFilteredTransactions } = useContext(AppContext);
  const { role } = useContext(RoleContext);
  const transactions = getFilteredTransactions();

  if (transactions.length === 0) {
    return (
      <div className="card">
        <p className="text-gray-500 py-8">No transactions found</p>
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Date</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Description</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
            <th className="text-left py-3 px-4 font-semibold text-gray-900">Type</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-900">Amount</th>
            {role === 'admin' && <th className="text-center py-3 px-4 font-semibold text-gray-900">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-3 px-4 text-gray-700">
                {new Date(transaction.date).toLocaleDateString('en-IN')}
              </td>
              <td className="py-3 px-4 text-gray-700">{transaction.description}</td>
              <td className="py-3 px-4 text-gray-600">{transaction.category}</td>
              <td className="py-3 px-4">
                <span
                  className={`inline-block px-1.5 py-0.5 rounded text-xs font-medium ${
                    transaction.type === 'income'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {transaction.type === 'income' ? 'Income' : 'Expense'}
                </span>
              </td>
              <td
                className={`py-3 px-4 text-right font-medium ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
              </td>
              {role === 'admin' && (
                <td className="py-3 px-4 text-center">
                  <button
                    onClick={() => onEditOpen(transaction)}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Edit
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
