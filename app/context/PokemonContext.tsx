/**
 * PokemonContext - Global state for pokemon list from PokeAPI
 * Features self-healing: auto-fetches if list is empty (handles direct URL reload)
 */

import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { PokemonListItem } from '../types/pokemon';

interface PokemonContextValue {
  pokemonList: PokemonListItem[];
  isLoading: boolean;
  error: string | null;
  setPokemonList: (list: PokemonListItem[]) => void;
  refetch: () => Promise<void>;
}

const PokemonContext = createContext<PokemonContextValue | undefined>(undefined);

const POKEAPI_ENDPOINT = 'https://pokeapi.co/api/v2/pokemon?limit=151&offset=0';

export function PokemonProvider({ children }: { children: ReactNode }) {
  const [pokemonList, setPokemonList] = useState<PokemonListItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPokemonList = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(POKEAPI_ENDPOINT);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setPokemonList(data.results || []);
    } catch (error) {
      console.error('Failed to fetch pokemon list:', error);
      setError('Failed to load Pokemon. Please try again.');
      setPokemonList([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Self-healing: auto-fetch if list is empty
  // Handles direct reload to any route
  useEffect(() => {
    if (pokemonList.length === 0 && !isLoading) {
      fetchPokemonList();
    }
  }, []);

  const value: PokemonContextValue = {
    pokemonList,
    isLoading,
    error,
    setPokemonList,
    refetch: fetchPokemonList,
  };

  return (
    <PokemonContext.Provider value={value}>
      {children}
    </PokemonContext.Provider>
  );
}

export function usePokemon() {
  const context = useContext(PokemonContext);
  if (context === undefined) {
    throw new Error('usePokemon must be used within a PokemonProvider');
  }
  return context;
}
