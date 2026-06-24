/**
 * TopBar - Header with logo and theme toggle
 * Sits inside phone-header (blur + sticky handled by CSS)
 */

import { Link } from 'react-router';
import { useTheme } from '../../context/ThemeContext';

export default function TopBar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center justify-between px-5 py-3">
      <Link
        to="/home"
        className="retro-title text-red-500 text-xs no-underline hover:opacity-80 transition-opacity"
      >
        Pokemon
      </Link>

      <div className="flex items-center gap-3">
        <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">
          Catch & Collect!
        </span>

        <button
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </div>
  );
}
