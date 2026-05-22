import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Dashboard', to: '/' },
  { label: 'Books', to: '/books' },
  { label: 'Students', to: '/students' },
];

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const activeCls = 'text-amber-200 border-b-2 border-amber-300 font-semibold';
  const inactiveCls = 'text-amber-100 hover:text-white transition-colors';

  return (
    <nav className="bg-amber-800 shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 text-amber-50 font-bold text-xl">
            <span aria-hidden="true">📚</span>
            <span>LibraryMS</span>
          </NavLink>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium pb-1 ${isActive ? activeCls : inactiveCls}`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Hamburger button (mobile) */}
          <button
            className="md:hidden text-amber-100 hover:text-white focus:outline-none focus:ring-2 focus:ring-amber-300 rounded p-1"
            onClick={() => setIsMenuOpen((o) => !o)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-amber-900 px-4 pb-4 pt-2 flex flex-col gap-3">
          {links.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `block text-sm font-medium py-2 px-3 rounded-lg ${
                  isActive
                    ? 'bg-amber-700 text-amber-100'
                    : 'text-amber-200 hover:bg-amber-700 hover:text-white'
                } transition-colors`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default NavBar;
