import { useState } from 'react';
import { getAllStudents, deleteStudent } from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';
import { useToast } from '../context/ToastContext';
import { useApi } from '../hooks/useApi';
import StudentList from '../components/StudentList';
import StudentForm from '../components/StudentForm';
import BorrowHistoryPanel from '../components/BorrowHistoryPanel';
import ConfirmDialog from '../components/ConfirmDialog';

function StudentsPage() {
  const showToast = useToast();

  const { data: students, loading, error, refetch } = useApi(getAllStudents);

  // Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // Borrow history panel
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [viewingStudent, setViewingStudent] = useState(null);

  // Delete confirmation
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingStudent, setDeletingStudent] = useState(null);

  // ── Add / Edit ──────────────────────────────────────
  const handleAddClick = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  // ── Delete ──────────────────────────────────────────
  const handleDeleteClick = (student) => {
    setDeletingStudent(student);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    setConfirmOpen(false);
    try {
      await deleteStudent(deletingStudent.id);
      showToast(`"${deletingStudent.name}" deleted.`, 'success');
      refetch();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setDeletingStudent(null);
    }
  };

  // ── View Borrows ────────────────────────────────────
  const handleViewBorrows = (student) => {
    setViewingStudent(student);
    setIsHistoryOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-amber-900">Students</h1>
          <p className="text-stone-500 mt-1">
            {!loading && !error && `${students?.length ?? 0} registered students`}
          </p>
        </div>
        <button
          onClick={handleAddClick}
          className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Student
        </button>
      </div>

      {/* Student list */}
      <StudentList
        students={students ?? []}
        loading={loading}
        error={error}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
        onViewBorrows={handleViewBorrows}
        onRetry={refetch}
      />

      {/* Modals */}
      <StudentForm
        isOpen={isFormOpen}
        student={editingStudent}
        onClose={() => setIsFormOpen(false)}
        onSuccess={refetch}
      />

      <BorrowHistoryPanel
        isOpen={isHistoryOpen}
        student={viewingStudent}
        onClose={() => setIsHistoryOpen(false)}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Student"
        message={`Are you sure you want to delete "${deletingStudent?.name}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => { setConfirmOpen(false); setDeletingStudent(null); }}
      />
    </div>
  );
}

export default StudentsPage;
