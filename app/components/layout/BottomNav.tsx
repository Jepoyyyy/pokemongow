/**
 * BottomNav - Navigation bar for main app sections
 * Sits inside phone-footer (blur + sticky handled by CSS)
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
      className="flex justify-around items-center py-2 px-2"
      style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}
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
              ${active ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}
              flex flex-col items-center p-2 min-w-[60px]
              text-sm font-${active ? 'bold' : 'normal'}
              focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-lg
              transition-colors duration-200
            `}
          >
            <div className="text-xl mb-0.5" aria-hidden="true">
              {item.icon}
            </div>
            <div className="text-[10px] uppercase tracking-wider">{item.label}</div>
          </Link>
        );
      })}
    </nav>
  );
}
