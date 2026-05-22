import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { getBorrowsByStudent, returnBook } from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';
import { useToast } from '../context/ToastContext';

/**
 * Modal panel showing a student's borrow history with return capability.
 */
function BorrowHistoryPanel({ isOpen, student, onClose }) {
  const showToast = useToast();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [returningId, setReturningId] = useState(null);

  useEffect(() => {
    if (!isOpen || !student) return;
    setLoading(true);
    getBorrowsByStudent(student.id)
      .then(setRecords)
      .catch(() => showToast('Failed to load borrow history.', 'error'))
      .finally(() => setLoading(false));
  }, [isOpen, student]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!isOpen || !student) return null;

  const handleReturn = async (record) => {
    setReturningId(record.id);
    try {
      await returnBook(record.id);
      showToast('Book returned successfully!', 'success');
      // Update the record in local state
      setRecords((prev) =>
        prev.map((r) =>
          r.id === record.id ? { ...r, returnDate: new Date().toISOString() } : r
        )
      );
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setReturningId(null);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric',
    });
  };

  const content = (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="borrow-history-title"
    >
      <div
        className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-amber-50 w-full md:max-w-2xl md:rounded-2xl rounded-t-2xl shadow-xl border border-amber-200 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-200 bg-white rounded-t-2xl shrink-0">
          <div>
            <h2 id="borrow-history-title" className="text-lg font-bold text-amber-900">
              Borrow History
            </h2>
            <p className="text-sm text-stone-500">{student.name}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close borrow history"
            className="text-stone-400 hover:text-stone-600 text-2xl leading-none focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-white border border-amber-200 rounded-xl p-4 animate-pulse">
                  <div className="h-4 bg-amber-100 rounded w-1/2 mb-2" />
                  <div className="h-3 bg-amber-100 rounded w-1/3" />
                </div>
              ))}
            </div>
          ) : records.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-3" aria-hidden="true">📋</div>
              <p className="text-stone-500">No borrow records found for this student.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {records.map((record) => (
                <div
                  key={record.id}
                  className="bg-white border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-3"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-amber-900 text-sm">
                      {record.book?.title ?? `Book #${record.book?.id}`}
                    </p>
                    <p className="text-xs text-stone-500 mt-1">
                      Borrowed: {formatDate(record.borrowDate)}
                      {' · '}
                      {record.returnDate
                        ? `Returned: ${formatDate(record.returnDate)}`
                        : <span className="text-amber-700 font-medium">Not yet returned</span>
                      }
                    </p>
                  </div>
                  {!record.returnDate && (
                    <button
                      onClick={() => handleReturn(record)}
                      disabled={returningId === record.id}
                      className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {returningId === record.id ? 'Returning…' : 'Return'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-amber-200 bg-white rounded-b-2xl shrink-0">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 rounded-lg text-sm font-semibold bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

export default BorrowHistoryPanel;
