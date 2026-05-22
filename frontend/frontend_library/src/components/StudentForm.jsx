import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { createStudent, updateStudent } from '../services/api';
import { getErrorMessage } from '../utils/errorMessage';
import { useToast } from '../context/ToastContext';

const EMPTY_FORM = { name: '', email: '', phone: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Reusable form for adding and editing students.
 */
function StudentForm({ isOpen, student, onClose, onSuccess }) {
  const showToast = useToast();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(
        student
          ? { name: student.name, email: student.email, phone: student.phone ?? '' }
          : EMPTY_FORM
      );
      setErrors({});
    }
  }, [isOpen, student]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!EMAIL_RE.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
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
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
    };

    setSubmitting(true);
    try {
      if (student) {
        await updateStudent(student.id, payload);
        showToast('Student updated successfully!', 'success');
      } else {
        await createStudent(payload);
        showToast('Student added successfully!', 'success');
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
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const content = (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-form-title"
    >
      <div
        className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative bg-amber-50 w-full md:max-w-lg md:rounded-2xl rounded-t-2xl shadow-xl border border-amber-200 overflow-y-auto max-h-screen">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-200 bg-white rounded-t-2xl">
          <h2 id="student-form-title" className="text-lg font-bold text-amber-900">
            {student ? 'Edit Student' : 'Add New Student'}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close form"
            className="text-stone-400 hover:text-stone-600 text-2xl leading-none focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">
              Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Jane Smith"
              aria-required="true"
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={`w-full border rounded-lg px-3 py-2 text-sm bg-white text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                errors.name ? 'border-red-400' : 'border-amber-300'
              }`}
            />
            {errors.name && (
              <p id="name-error" className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">
              Email <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="e.g. jane@example.com"
              aria-required="true"
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`w-full border rounded-lg px-3 py-2 text-sm bg-white text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                errors.email ? 'border-red-400' : 'border-amber-300'
              }`}
            />
            {errors.email && (
              <p id="email-error" className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="e.g. +1 555 000 1234"
              className="w-full border border-amber-300 rounded-lg px-3 py-2 text-sm bg-white text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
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
              {submitting ? 'Saving…' : student ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}

export default StudentForm;
