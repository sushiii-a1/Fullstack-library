import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { createBook, updateBook } from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';
import { useToast } from '../context/ToastContext';

const EMPTY_FORM = { title: '', author: '', genre: '', available: true };

/**
 * Reusable form for adding and editing books.
 * Rendered as a modal on md+ and full-screen on mobile.
 */
function BookForm({ isOpen, book, onClose, onSuccess }) {
  const showToast = useToast();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (isOpen) {
      setForm(
        book
          ? { title: book.title, author: book.author, genre: book.genre ?? '', available: book.available }
          : EMPTY_FORM
      );
      setErrors({});
    }
  }, [isOpen, book]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required.';
    if (!form.author.trim()) errs.author = 'Author is required.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    const payload = {
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre.trim() || null,
      available: form.available,
    };

    setSubmitting(true);
    try {
      if (book) {
        await updateBook(book.id, payload);
        showToast('Book updated successfully!', 'success');
      } else {
        await createBook(payload);
        showToast('Book added successfully!', 'success');
      }
      onSuccess();
      onClose();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const content = (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-form-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative bg-amber-50 w-full md:max-w-lg md:rounded-2xl rounded-t-2xl shadow-xl border border-amber-200 overflow-y-auto max-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-200 bg-white rounded-t-2xl">
          <h2 id="book-form-title" className="text-lg font-bold text-amber-900">
            {book ? 'Edit Book' : 'Add New Book'}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close form"
            className="text-stone-400 hover:text-stone-600 transition-colors text-2xl leading-none focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-stone-700 mb-1">
              Title <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="title"
              name="title"
              type="text"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Harry Potter"
              aria-required="true"
              aria-describedby={errors.title ? 'title-error' : undefined}
              className={`w-full border rounded-lg px-3 py-2 text-sm bg-white text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                errors.title ? 'border-red-400' : 'border-amber-300'
              }`}
            />
            {errors.title && (
              <p id="title-error" className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          {/* Author */}
          <div>
            <label htmlFor="author" className="block text-sm font-medium text-stone-700 mb-1">
              Author <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="author"
              name="author"
              type="text"
              value={form.author}
              onChange={handleChange}
              placeholder="e.g. J.K. Rowling"
              aria-required="true"
              aria-describedby={errors.author ? 'author-error' : undefined}
              className={`w-full border rounded-lg px-3 py-2 text-sm bg-white text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                errors.author ? 'border-red-400' : 'border-amber-300'
              }`}
            />
            {errors.author && (
              <p id="author-error" className="text-red-500 text-xs mt-1">{errors.author}</p>
            )}
          </div>

          {/* Genre */}
          <div>
            <label htmlFor="genre" className="block text-sm font-medium text-stone-700 mb-1">
              Genre
            </label>
            <input
              id="genre"
              name="genre"
              type="text"
              value={form.genre}
              onChange={handleChange}
              placeholder="e.g. Fantasy, Science Fiction, Mystery…"
              className="w-full border border-amber-300 rounded-lg px-3 py-2 text-sm bg-white text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Available */}
          <div className="flex items-center gap-3">
            <input
              id="available"
              name="available"
              type="checkbox"
              checked={form.available}
              onChange={handleChange}
              className="w-4 h-4 accent-amber-600 focus:ring-2 focus:ring-amber-500 rounded"
            />
            <label htmlFor="available" className="text-sm font-medium text-stone-700">
              Available for borrowing
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold bg-amber-100 hover:bg-amber-200 text-amber-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? 'Saving…' : book ? 'Save Changes' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

export default BookForm;
