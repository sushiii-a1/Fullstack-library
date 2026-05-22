import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllBooks, getAllStudents } from '../services/api';
import StatCard from '../components/StatCard';

function DashboardPage() {
  const [books, setBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([getAllBooks(), getAllStudents()])
      .then(([booksData, studentsData]) => {
        setBooks(booksData ?? []);
        setStudents(studentsData ?? []);
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  const availableCount = books.filter((b) => b.available).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-amber-900">Welcome back 👋</h1>
        <p className="text-stone-500 mt-1">Here's a quick overview of your library.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <StatCard
          label="Total Books"
          value={books.length}
          icon="📚"
          loading={loading}
          error={error}
        />
        <StatCard
          label="Total Students"
          value={students.length}
          icon="🎓"
          loading={loading}
          error={error}
        />
        <StatCard
          label="Available Books"
          value={availableCount}
          icon="✅"
          loading={loading}
          error={error}
        />
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/books"
          className="group bg-white border border-amber-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex items-center gap-4"
        >
          <div className="text-4xl" aria-hidden="true">📖</div>
          <div>
            <h2 className="font-bold text-amber-900 group-hover:text-amber-700 transition-colors">
              Manage Books
            </h2>
            <p className="text-sm text-stone-500 mt-0.5">Add, edit, search, and borrow books</p>
          </div>
          <svg className="ml-auto w-5 h-5 text-amber-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>

        <Link
          to="/students"
          className="group bg-white border border-amber-200 rounded-2xl p-6 hover:shadow-md transition-shadow flex items-center gap-4"
        >
          <div className="text-4xl" aria-hidden="true">👩‍🎓</div>
          <div>
            <h2 className="font-bold text-amber-900 group-hover:text-amber-700 transition-colors">
              Manage Students
            </h2>
            <p className="text-sm text-stone-500 mt-0.5">Register students and view borrow history</p>
          </div>
          <svg className="ml-auto w-5 h-5 text-amber-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

export default DashboardPage;
