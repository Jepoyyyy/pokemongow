/**
 * Home Page - List all Pokemon (SSR)
 * Uses route loader for server-side fetch — no client waterfall
 */

import { useState, useEffect } from 'react';
import type { Route } from './+types/home';
import PokemonCard from '../components/pokemon/PokemonCard';
import LoadingPokeball from '../components/ui/LoadingPokeball';

export async function loader() {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151&offset=0');
  if (!response.ok) throw new Response('Failed to load Pokemon list', { status: 500 });
  const data = await response.json();
  const pokemonList: { name: string; url: string }[] = data.results || [];
  return { pokemonList };
}

export function links(args: Route.LinksArgs) {
  const pokemonList = args?.data?.pokemonList;
  if (!pokemonList?.length) return [];
  // Preload first 2 LCP images so browser discovers them immediately
  return pokemonList.slice(0, 2).map((p: { url: string }) => {
    const parts = p.url.split('/').filter(Boolean);
    const id = parseInt(parts[parts.length - 1], 10);
    return {
      rel: 'preload',
      href: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${id}.gif`,
      as: 'image',
      fetchPriority: 'high' as const,
    };
  });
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
          const id = extractIdFromUrl(pokemon.url);
          const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${id}.gif`;

          return (
            <PokemonCard
              key={pokemon.url}
              id={id}
              name={pokemon.name}
              sprite={spriteUrl}
              variant="home"
              priority={index < 2}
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
