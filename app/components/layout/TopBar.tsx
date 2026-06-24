/**
 * TopBar - Header with logo and theme toggle
 * Shows on all routes except landing page
 */

import { Link } from 'react-router';
import { useTheme } from '../../context/ThemeContext';

export default function TopBar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-red-500 dark:bg-red-700 text-white px-5 py-4 flex justify-between items-center shadow-md fixed top-0 left-0 right-0 z-50">
      <Link
        to="/home"
        className="text-white no-underline text-2xl font-bold hover:opacity-80 transition-opacity"
      >
        Pokemon
      </Link>

      <div className="flex items-center gap-4">
        <span className="text-sm">Catch & Collect!</span>

        <button
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-500"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
}
