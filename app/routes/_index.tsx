/**
 * Landing Page - Entry point with preload
 * User clicks to continue → fetch pokemon list → navigate to /home
 */

import { useState } from 'react';
import { useNavigate } from 'react-router';
import { usePokemon } from '../context/PokemonContext';
import type { Route } from './+types/_index';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Pokemon Game' },
    { name: 'description', content: 'Catch and collect Pokemon!' },
  ];
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { refetch } = usePokemon();
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = async () => {
    setIsLoading(true);
    try {
      await refetch();
      navigate('/home');
    } catch (error) {
      console.error('Failed to load pokemon:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 bg-gradient-to-b from-red-500 to-red-600">
        <div className="pokeball-spinner mb-6" />
        <div className="text-white text-xl font-semibold">Loading Pokemon...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 bg-gradient-to-b from-red-500 to-red-600">
      <h1 className="text-5xl font-bold text-white mb-8 animate-[fade-in_0.5s_ease-out]">
        Pokemon
      </h1>

      <div className="text-8xl mb-12 animate-[float_2s_ease-in-out_infinite]">
        ⚡
      </div>

      <button
        onClick={handleContinue}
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
