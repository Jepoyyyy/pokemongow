/**
 * Home Page - List all Pokemon
 * Shows pokemon list from context with loading state
 */

import { usePokemon } from '../context/PokemonContext';
import type { Route } from './+types/home';
import PokemonCard from '../components/pokemon/PokemonCard';
import LoadingPokeball from '../components/ui/LoadingPokeball';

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

export default function HomePage() {
  const { pokemonList, isLoading, error, refetch } = usePokemon();

  if (isLoading) {
    return <LoadingPokeball />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="text-xl text-red-600 dark:text-red-400 mb-6">
          {error}
        </div>
        <button
          onClick={refetch}
          className="bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (pokemonList.length === 0) {
    return <LoadingPokeball />;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        All Pokemon
      </h1>
      <div className="grid grid-cols-2 gap-4">
        {pokemonList.map((pokemon) => {
          const id = extractIdFromUrl(pokemon.url);
          // Use animated showdown sprite (GIF)
          const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/showdown/${id}.gif`;

          return (
            <PokemonCard
              key={pokemon.url}
              id={id}
              name={pokemon.name}
              sprite={spriteUrl}
              variant="home"
            />
          );
        })}
      </div>
    </div>
  );
}
