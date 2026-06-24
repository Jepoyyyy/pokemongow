/**
 * BottomNav - Navigation bar for main app sections
 * Shows on all routes except landing page
 */

import { Link, useLocation } from 'react-router';

export default function BottomNav() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/home') {
      return location.pathname === '/home' || location.pathname.startsWith('/pokemon/');
    }
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { path: '/home', label: 'Home', icon: '🏠', ariaLabel: 'Navigate to home page' },
    { path: '/catch', label: 'Catch', icon: '⚡', ariaLabel: 'Navigate to catch page' },
    { path: '/my-pokemon', label: 'My Pokemon', icon: '🎒', ariaLabel: 'Navigate to my pokemon collection' },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-around items-center py-2 shadow-lg z-50"
      role="navigation"
      aria-label="Main navigation"
    >
      {navItems.map((item) => {
        const active = isActive(item.path);
        return (
          <Link
            key={item.path}
            to={item.path}
            aria-label={item.ariaLabel}
            aria-current={active ? 'page' : undefined}
            className={`
              text-decoration-none
              ${active ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}
              flex flex-col items-center p-2 min-w-[60px]
              text-sm font-${active ? 'bold' : 'normal'}
              focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-lg
              transition-colors duration-200
            `}
          >
            <div className="text-2xl mb-1" aria-hidden="true">
              {item.icon}
            </div>
            <div className="text-xs">{item.label}</div>
          </Link>
        );
      })}
    </nav>
  );
}
