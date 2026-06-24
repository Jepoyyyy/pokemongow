/**
 * Landing Page - Entry point
 * Click to continue → navigate to /home
 */

import { useNavigate } from 'react-router';
import type { Route } from './+types/_index';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Pokemon Game' },
    { name: 'description', content: 'Catch and collect Pokemon!' },
  ];
}

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4" style={{ background: '#091057' }}>
      <h1 className="text-5xl font-bold text-white mb-8 animate-[fade-in_0.5s_ease-out]">
        Pokemon
      </h1>

      <div className="text-8xl mb-12 animate-[float_2s_ease-in-out_infinite]">
        ⚡
      </div>

      <button
        onClick={() => navigate('/home')}
        className="bg-white hover:bg-gray-100 text-red-600 font-bold text-xl py-4 px-12 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 animate-[fade-in_0.5s_ease-out_0.3s_both]"
      >
        Click to Continue
      </button>

      <footer className="absolute bottom-8 text-white/80 text-sm">
        Built for JDT purpose by Jepoyyyy
      </footer>
    </div>
  );
}
