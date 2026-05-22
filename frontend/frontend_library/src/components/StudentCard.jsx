/**
 * Displays a single student in a card layout.
 */
function StudentCard({ student, onEdit, onDelete, onViewBorrows }) {
  return (
    <div className="bg-white border border-amber-200 rounded-2xl shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Avatar + name */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 font-bold text-lg shrink-0"
          aria-hidden="true"
        >
          {student.name.charAt(0).toUpperCase()}
        </div>
        <h3 className="font-bold text-amber-900 text-base leading-snug">{student.name}</h3>
      </div>

      {/* Details */}
      <div className="text-sm text-stone-600 space-y-1">
        <p className="flex items-center gap-2">
          <svg className="w-4 h-4 text-stone-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          {student.email}
        </p>
        {student.phone && (
          <p className="flex items-center gap-2">
            <svg className="w-4 h-4 text-stone-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {student.phone}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-amber-100">
        <button
          onClick={() => onViewBorrows(student)}
          className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500"
        >
          View Borrows
        </button>
        <button
          onClick={() => onEdit(student)}
          className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(student)}
          className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default StudentCard;
