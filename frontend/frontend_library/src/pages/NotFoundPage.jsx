import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-7xl mb-4" aria-hidden="true">📚</div>
        <h1 className="text-4xl font-bold text-amber-900 mb-2">404</h1>
        <p className="text-stone-500 mb-6">Oops — this page doesn't exist.</p>
        <Link
          to="/"
          className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
