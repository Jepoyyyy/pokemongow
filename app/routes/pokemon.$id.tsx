/**
 * Pokemon Detail Page (from Home list)
 * Shows detailed information about a specific pokemon
 */

import { useLoaderData, Link } from 'react-router';
import type { Route } from './+types/pokemon.$id';
import type { PokemonDetail as PokemonDetailType } from '../types/pokemon';
import PokemonDetail from '../components/pokemon/PokemonDetail';

export async function loader({ params }: Route.LoaderArgs) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${params.id}`);
  if (!response.ok) {
    throw new Response('Pokemon not found', { status: 404 });
  }
  const pokemon: PokemonDetailType = await response.json();
  return { pokemon };
}

export function meta({ params }: Route.MetaArgs) {
  return [
    { title: `Pokemon #${params.id} - Pokemon Detail` },
    { name: 'description', content: `Details about Pokemon #${params.id}` },
  ];
}

export default function PokemonDetailPage() {
  const { pokemon } = useLoaderData<typeof loader>();

  // Use animated showdown sprite (GIF) with fallback to static artwork
  const spriteUrl = pokemon.sprites.other.showdown?.front_default ||
                    pokemon.sprites.other['official-artwork'].front_default;

  // Extract stat values
  const hp = pokemon.stats.find(s => s.stat.name === 'hp')?.base_stat || 0;
  const attack = pokemon.stats.find(s => s.stat.name === 'attack')?.base_stat || 0;
  const defense = pokemon.stats.find(s => s.stat.name === 'defense')?.base_stat || 0;
  const speed = pokemon.stats.find(s => s.stat.name === 'speed')?.base_stat || 0;

  const types = pokemon.types.map(t => t.type.name);
  const abilities = pokemon.abilities.map(a => a.ability.name);

  return (
    <div className="container mx-auto px-4 py-6 max-w-full">
      <Link
        to="/home"
        className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
      >
        ← Back to Home
      </Link>

      <PokemonDetail
        id={pokemon.id}
        name={pokemon.name}
        sprite={spriteUrl}
        types={types}
        stats={{ hp, attack, defense, speed }}
        height={pokemon.height}
        weight={pokemon.weight}
        abilities={abilities}
        variant="home"
      />
    </div>
  );
}
