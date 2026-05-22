/**
 * Summary stat card for the Dashboard.
 */
function StatCard({ label, value, icon, loading, error }) {
  return (
    <div className="bg-white border border-amber-200 rounded-2xl shadow-sm p-6 flex items-center gap-4">
      <div className="text-4xl" aria-hidden="true">{icon}</div>
      <div className="flex-1">
        <p className="text-sm text-stone-500 font-medium uppercase tracking-wide">{label}</p>
        {loading ? (
          <div className="mt-1 h-8 w-16 bg-amber-100 rounded animate-pulse" aria-label="Loading…" />
        ) : error ? (
          <p className="text-red-500 text-sm mt-1">Failed to load</p>
        ) : (
          <p className="text-3xl font-bold text-amber-900 mt-1">{value}</p>
        )}
      </div>
    </div>
  );
}

export default StatCard;
