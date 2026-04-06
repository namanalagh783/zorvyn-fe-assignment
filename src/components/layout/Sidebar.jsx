import { Link, useLocation } from 'react-router-dom';

export function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <nav className="p-8">
        <div className="space-y-2">
          <Link
            to="/"
            onClick={onClose}
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/')
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/transactions"
            onClick={onClose}
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/transactions')
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Transactions
          </Link>
          <Link
            to="/insights"
            onClick={onClose}
            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive('/insights')
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            Insights
          </Link>
        </div>
      </nav>
    </aside>
  );
}
