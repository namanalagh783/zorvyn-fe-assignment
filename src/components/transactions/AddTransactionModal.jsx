import { useContext, useState, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';

export function AddTransactionModal({ isOpen, onClose, editingTransaction = null }) {
  const { addTransaction, editTransaction } = useContext(AppContext);
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    description: '',
    category: 'Food',
    type: 'expense',
    amount: '',
  });

  useEffect(() => {
    if (isOpen) {
      if (editingTransaction) {
        setForm({
          date: editingTransaction.date,
          description: editingTransaction.description,
          category: editingTransaction.category,
          type: editingTransaction.type,
          amount: editingTransaction.amount.toString(),
        });
      } else {
        setForm({
          date: new Date().toISOString().split('T')[0],
          description: '',
          category: 'Food',
          type: 'expense',
          amount: '',
        });
      }
    }
  }, [isOpen, editingTransaction]);

  const categories = [
    'Food',
    'Transport',
    'Shopping',
    'Utilities',
    'Entertainment',
    'Salary',
    'Freelance',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description || !form.amount) {
      alert('Please fill all fields');
      return;
    }

    if (editingTransaction) {
      editTransaction(editingTransaction.id, {
        ...form,
        amount: parseFloat(form.amount),
      });
    } else {
      addTransaction({
        ...form,
        amount: parseFloat(form.amount),
      });
    }

    setForm({
      date: new Date().toISOString().split('T')[0],
      description: '',
      category: 'Food',
      type: 'expense',
      amount: '',
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="card w-full max-w-md">
        <h2 className="page-title mb-4">
          {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="card-label block mb-2">Date</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="card-label block mb-2">Description</label>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="e.g., Coffee at Cafe"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="card-label block mb-2">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="card-label block mb-2">Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div>
            <label className="card-label block mb-2">Amount (₹)</label>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              placeholder="0"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-500 rounded-lg text-sm font-medium text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {editingTransaction ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
