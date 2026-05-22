import { useState, useCallback } from 'react';
import { getAllBooks, searchBooks, deleteBook } from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';
import { useToast } from '../context/ToastContext';
import { useApi } from '../hooks/useApi';
import BookList from '../components/BookList';
import BookForm from '../components/BookForm';
import BorrowPanel from '../components/BorrowPanel';
import SearchBar from '../components/SearchBar';
import ConfirmDialog from '../components/ConfirmDialog';

function BooksPage() {
  const showToast = useToast();

  // Primary data fetch
  const { data: allBooks, loading, error, refetch } = useApi(getAllBooks);

  // Displayed books (may be filtered by search)
  const [displayedBooks, setDisplayedBooks] = useState(null);
  const [isSearchActive, setIsSearchActive] = useState(false);

  // Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  // Borrow panel state
  const [isBorrowOpen, setIsBorrowOpen] = useState(false);
  const [borrowingBook, setBorrowingBook] = useState(null);

  // Delete confirmation state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingBook, setDeletingBook] = useState(null);

  // The books to render: search results override the full list
  const books = isSearchActive ? (displayedBooks ?? []) : (allBooks ?? []);

  // ── Search ──────────────────────────────────────────
  const handleSearch = useCallback(async (query, type) => {
    try {
      const results = await searchBooks({ [type]: query });
      setDisplayedBooks(results ?? []);
      setIsSearchActive(true);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    }
  }, [showToast]);

  const handleClearSearch = useCallback(() => {
    setDisplayedBooks(null);
    setIsSearchActive(false);
  }, []);

  // ── Add / Edit ──────────────────────────────────────
  const handleAddClick = () => {
    setEditingBook(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (book) => {
    setEditingBook(book);
    setIsFormOpen(true);
  };

  const handleFormSuccess = () => {
    refetch();
    if (isSearchActive) handleClearSearch();
  };

  // ── Delete ──────────────────────────────────────────
  const handleDeleteClick = (book) => {
    setDeletingBook(book);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    setConfirmOpen(false);
    try {
      await deleteBook(deletingBook.id);
      showToast(`"${deletingBook.title}" deleted.`, 'success');
      refetch();
      if (isSearchActive) handleClearSearch();
    } catch (err) {
      // 500 on delete usually means the book has active borrow records
      const msg =
        err?.response?.status >= 500
          ? `Cannot delete "${deletingBook.title}". It may have active borrow records. Return the book first, then try again.`
          : getErrorMessage(err);
      showToast(msg, 'error');
    } finally {
      setDeletingBook(null);
    }
  };

  // ── Borrow ──────────────────────────────────────────
  const handleBorrowClick = (book) => {
    setBorrowingBook(book);
    setIsBorrowOpen(true);
  };

  const handleBorrowSuccess = () => {
    refetch();
    if (isSearchActive) handleClearSearch();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-amber-900">Books</h1>
          <p className="text-stone-500 mt-1">
            {!loading && !error && `${allBooks?.length ?? 0} books in the library`}
          </p>
        </div>
        <button
          onClick={handleAddClick}
          className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Book
        </button>
      </div>

      {/* Search bar */}
      <div className="mb-6">
        <SearchBar onSearch={handleSearch} onClear={handleClearSearch} />
        {isSearchActive && (
          <p className="text-sm text-stone-500 mt-2">
            Showing {books.length} search result{books.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {/* Book list */}
      <BookList
        books={books}
        loading={loading}
        error={error}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
        onBorrow={handleBorrowClick}
        onRetry={refetch}
      />

      {/* Modals */}
      <BookForm
        isOpen={isFormOpen}
        book={editingBook}
        onClose={() => setIsFormOpen(false)}
        onSuccess={handleFormSuccess}
      />

      <BorrowPanel
        isOpen={isBorrowOpen}
        book={borrowingBook}
        onClose={() => setIsBorrowOpen(false)}
        onSuccess={handleBorrowSuccess}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Book"
        message={`Are you sure you want to delete "${deletingBook?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => { setConfirmOpen(false); setDeletingBook(null); }}
      />
    </div>
  );
}

export default BooksPage;
