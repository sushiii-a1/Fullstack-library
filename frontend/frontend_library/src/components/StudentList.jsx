import StudentCard from './StudentCard';

/**
 * Renders a responsive grid of StudentCard components.
 * Handles loading, error, and empty states.
 */
function StudentList({ students, loading, error, onEdit, onDelete, onViewBorrows, onRetry }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white border border-amber-200 rounded-2xl p-5 animate-pulse">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-amber-100" />
              <div className="h-5 bg-amber-100 rounded w-1/2" />
            </div>
            <div className="h-4 bg-amber-100 rounded w-3/4 mb-2" />
            <div className="h-4 bg-amber-100 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-500 font-medium mb-4">Failed to load students.</p>
        <button
          onClick={onRetry}
          className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!students || students.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4" aria-hidden="true">🎓</div>
        <p className="text-stone-500 font-medium">No students found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onEdit={onEdit}
          onDelete={onDelete}
          onViewBorrows={onViewBorrows}
        />
      ))}
    </div>
  );
}

export default StudentList;
