/**
 * Displays a single book in a card layout.
 */
function BookCard({ book, onEdit, onDelete, onBorrow }) {
  return (
    <div className="bg-white border border-amber-200 rounded-2xl shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-bold text-amber-900 text-base leading-snug line-clamp-2">
          {book.title}
        </h3>
        <span
          className={`shrink-0 text-xs font-semibold px-2 py-1 rounded-full ${
            book.available
              ? 'bg-green-100 text-green-800'
              : 'bg-amber-200 text-amber-900'
          }`}
        >
          {book.available ? 'Available' : 'Borrowed'}
        </span>
      </div>

      {/* Details */}
      <div className="text-sm text-stone-600 space-y-1">
        <p>
          <span className="font-medium text-stone-500">Author: </span>
          {book.author}
        </p>
        <p>
          <span className="font-medium text-stone-500">Genre: </span>
          {book.genre || '—'}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-amber-100">
        {book.available && (
          <button
            onClick={() => onBorrow(book)}
            className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            Borrow
          </button>
        )}
        <button
          onClick={() => onEdit(book)}
          className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(book)}
          className="flex-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default BookCard;
