/**
 * Home Page - List all Pokemon (per-page client fetch)
 * Fetch 20 per page, loading fallback on transition
 */

import { useState, useEffect } from 'react';
import { useSearchParams, useLoaderData } from 'react-router';
import type { Route } from './+types/home';
import PokemonCard from '../components/pokemon/PokemonCard';
import LoadingPokeball from '../components/ui/LoadingPokeball';
import { getSpriteUrl } from '../utils/spriteUrl';

const ITEMS_PER_PAGE = 20;
const LS_KEY = 'pokemon-home-page';

function getSavedPage(): number | null {
  try {
    const saved = localStorage.getItem(LS_KEY);
    const n = parseInt(saved || '', 10);
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch { return null; }
}

function savePage(page: number): void {
  try { localStorage.setItem(LS_KEY, String(page)); } catch { /* noop */ }
}

interface PokemonItem {
  name: string;
  url: string;
}

// Extract ID from PokeAPI URL
function extractIdFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean);
  return parseInt(parts[parts.length - 1], 10);
}

export function meta() {
  return [
    { title: 'Home - Pokemon Game' },
    { name: 'description', content: 'Browse all Pokemon' },
  ];
}

export function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const raw = url.searchParams.get('page');
  return { urlPage: raw ? Math.max(1, parseInt(raw, 10) || 1) : null };
}

export default function HomePage() {
  const { urlPage } = useLoaderData<typeof loader>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentPage, setCurrentPage] = useState(() => urlPage ?? getSavedPage() ?? 1);
  const [pokemonList, setPokemonList] = useState<PokemonItem[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  // Fetch page data
  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError('');

    const offset = (currentPage - 1) * ITEMS_PER_PAGE;
    fetch(`https://pokeapi.co/api/v2/pokemon?limit=${ITEMS_PER_PAGE}&offset=${offset}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        if (cancelled) return;
        setPokemonList(data.results || []);
        setTotalPages(Math.ceil(data.count / ITEMS_PER_PAGE));
      })
      .catch(err => {
        if (cancelled) return;
        setError(err.message || 'Failed to load Pokemon');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => { cancelled = true; };
  }, [currentPage, retryKey]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    savePage(page);
    setSearchParams(page > 1 ? { page: String(page) } : {});
  };

  const handlePrevious = () => {
    goToPage(currentPage - 1);
  };

  const handleNext = () => {
    goToPage(currentPage + 1);
  };

  // Loading state (initial or page transition)
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          All Pokemon
        </h1>
        <div className="mb-6 text-center">
          <p className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300">
            Page {currentPage} of {totalPages}
          </p>
        </div>
        <LoadingPokeball />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          All Pokemon
        </h1>
        <div className="flex flex-col items-center justify-center min-h-[40vh] text-center">
          <p className="text-red-500 dark:text-red-400 text-lg mb-4">{error}</p>
          <button
            onClick={() => setRetryKey(k => k + 1)}
            className="bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (pokemonList.length === 0) {
    return (
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          All Pokemon
        </h1>
        <div className="flex flex-col items-center justify-center min-h-[40vh] text-center">
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            No Pokemon found.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        All Pokemon
      </h1>

      {/* Page Indicator */}
      <div className="mb-6 text-center">
        <p className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300">
          Page {currentPage} of {totalPages}
        </p>
      </div>

      {/* Pokemon Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {pokemonList.map((pokemon, index) => {
          const id = extractIdFromUrl(pokemon.url);
          const spriteUrl = getSpriteUrl(id);

          return (
            <PokemonCard
              key={pokemon.url}
              id={id}
              name={pokemon.name}
              sprite={spriteUrl}
              variant="home"
              priority={currentPage === 1 && index < 2}
              lazyLoad={index >= 4}
            />
          );
        })}
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-center gap-4 pb-8">
        <button
          onClick={handlePrevious}
          disabled={currentPage === 1}
          className="
            px-6 py-3 rounded-lg font-semibold text-lg
            bg-blue-500 hover:bg-blue-600
            dark:bg-blue-600 dark:hover:bg-blue-700
            text-white transition-colors duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            disabled:hover:bg-blue-500 dark:disabled:hover:bg-blue-600
            min-w-[120px]"
        >
          ← Previous
        </button>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="
            px-6 py-3 rounded-lg font-semibold text-lg
            bg-blue-500 hover:bg-blue-600
            dark:bg-blue-600 dark:hover:bg-blue-700
            text-white transition-colors duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            disabled:hover:bg-blue-500 dark:disabled:hover:bg-blue-600
            min-w-[120px]"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
