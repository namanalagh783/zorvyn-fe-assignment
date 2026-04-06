import { useState, useContext } from 'react';
import { RoleContext } from '../context/RoleContext';
import { TransactionFilters } from '../components/transactions/TransactionFilters';
import { TransactionTable } from '../components/transactions/TransactionTable';
import { AddTransactionModal } from '../components/transactions/AddTransactionModal';

export function Transactions() {
  const { role } = useContext(RoleContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleEditOpen = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="page-title">Transactions</h1>
        {role === 'admin' && (
          <button
            onClick={() => {
              setEditingTransaction(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2 bg-blue-500 rounded-lg text-sm font-medium text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Add Transaction
          </button>
        )}
      </div>

      <TransactionFilters />
      <TransactionTable onEditOpen={handleEditOpen} />

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        editingTransaction={editingTransaction}
      />
    </div>
  );
}
