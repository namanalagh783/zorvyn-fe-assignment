export function SummaryCard({ label, value, icon, color = 'text-gray-900', isPercentage = false }) {
  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <p className="card-label">{label}</p>
          <p className={`card-value ${color} mt-2`}>
            {isPercentage ? `${value}%` : `₹${value.toLocaleString('en-IN')}`}
          </p>
        </div>
        {icon && <div className="text-gray-600">{icon}</div>}
      </div>
    </div>
  );
}
