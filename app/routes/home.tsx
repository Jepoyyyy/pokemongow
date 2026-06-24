/**
 * Home Page - List all Pokemon (SSR with cache)
 * Uses route loader for server-side fetch with 60s in-memory cache
 * Game Boy Crystal sprites (3-8 KB each)
 */

import { useState, useEffect } from 'react';
import type { Route } from './+types/home';
import PokemonCard from '../components/pokemon/PokemonCard';
import LoadingPokeball from '../components/ui/LoadingPokeball';

// Server-side in-memory cache for PokeAPI list
const pokeCache: { data: { name: string; url: string }[] | null; ts: number } = {
  data: null,
  ts: 0,
};
const CACHE_TTL = 60_000; // 1 minute — balances freshness vs TTFB

const GAMEBOY_BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-ii/crystal';

function getGameboyUrl(id: number) {
  return `${GAMEBOY_BASE}/${id}.png`;
}

function getIdFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean);
  return parseInt(parts[parts.length - 1], 10);
}

export async function loader() {
  // Cache hit → instant TTFB
  if (pokeCache.data && Date.now() - pokeCache.ts < CACHE_TTL) {
    return { pokemonList: pokeCache.data };
  }
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151&offset=0');
  if (!res.ok) throw new Response('Failed', { status: 500 });
  const json = await res.json();
  const list: { name: string; url: string }[] = json.results || [];
  pokeCache.data = list;
  pokeCache.ts = Date.now();
  return { pokemonList: list };
}

export function links(args: Route.LinksArgs) {
  const list = args?.data?.pokemonList;
  if (!list?.length) return [];
  // Preload first 4 Game Boy sprites for above-fold cards
  return list.slice(0, 4).map((p: { url: string }) => ({
    rel: 'preload' as const,
    href: getGameboyUrl(getIdFromUrl(p.url)),
    as: 'image' as const,
    fetchPriority: 'high' as const,
  }));
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Home - Pokemon Game' },
    { name: 'description', content: 'Browse all Pokemon' },
  ];
}

// Extract ID from PokeAPI URL
function extractIdFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean);
  return parseInt(parts[parts.length - 1], 10);
}

export default function HomePage({ loaderData }: Route.ComponentProps) {
  const { pokemonList } = loaderData;

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(pokemonList.length / itemsPerPage);

  // Calculate slice indices
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPokemon = pokemonList.slice(startIndex, endIndex);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  if (pokemonList.length === 0) {
    return <LoadingPokeball />;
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
        {currentPokemon.map((pokemon, index) => {
          const id = getIdFromUrl(pokemon.url);
          // Game Boy Crystal sprite — 3-8 KB each
          const spriteUrl = getGameboyUrl(id);

          return (
            <PokemonCard
              key={pokemon.url}
              id={id}
              name={pokemon.name}
              sprite={spriteUrl}
              variant="home"
              priority={index < 4}
              lazyLoad={index >= 8}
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
