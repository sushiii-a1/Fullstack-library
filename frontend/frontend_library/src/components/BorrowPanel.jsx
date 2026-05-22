import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { getAllStudents, borrowBook } from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';
import { useToast } from '../context/ToastContext';

/**
 * Modal panel for borrowing a book.
 * Fetches the student list on open and lets staff select a student.
 */
function BorrowPanel({ isOpen, book, onClose, onSuccess }) {
  const showToast = useToast();
  const [students, setStudents] = useState([]);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedStudentId('');
    setLoadingStudents(true);
    getAllStudents()
      .then(setStudents)
      .catch(() => showToast('Failed to load students.', 'error'))
      .finally(() => setLoadingStudents(false));
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!isOpen || !book) return null;

  const handleBorrow = async () => {
    if (!selectedStudentId) {
      showToast('Please select a student.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await borrowBook({ bookId: book.id, studentId: Number(selectedStudentId) });
      showToast(`"${book.title}" borrowed successfully!`, 'success');
      onSuccess();
      onClose();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const content = (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="borrow-panel-title"
    >
      <div
        className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-amber-50 w-full md:max-w-md md:rounded-2xl rounded-t-2xl shadow-xl border border-amber-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-200 bg-white rounded-t-2xl">
          <h2 id="borrow-panel-title" className="text-lg font-bold text-amber-900">
            Borrow Book
          </h2>
          <button
            onClick={onClose}
            aria-label="Close borrow panel"
            className="text-stone-400 hover:text-stone-600 text-2xl leading-none focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-sm text-stone-600">
            Borrowing: <span className="font-semibold text-amber-900">{book.title}</span>
          </p>

          <div>
            <label htmlFor="student-select" className="block text-sm font-medium text-stone-700 mb-1">
              Select Student
            </label>
            {loadingStudents ? (
              <div className="h-10 bg-amber-100 rounded-lg animate-pulse" aria-label="Loading students…" />
            ) : (
              <select
                id="student-select"
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full border border-amber-300 rounded-lg px-3 py-2 text-sm bg-white text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="">— Choose a student —</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.email})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              Cancel
            </button>
            <button
              onClick={handleBorrow}
              disabled={submitting || loadingStudents}
              className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? 'Processing…' : 'Confirm Borrow'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

export default BorrowPanel;
