/**
 * PokemonCard - Reusable card component with variants
 * Supports both home list and my-pokemon collection views
 */

import { Link } from 'react-router';
import { memo, useState } from 'react';
import { getSpriteUrls } from '../../utils/spriteUrl';

interface PokemonCardProps {
  id: number;
  name: string;
  sprite: string;
  variant: 'home' | 'myPokemon';
  customName?: string;
  priority?: boolean;
  lazyLoad?: boolean;
}

const typeColorMap: Record<string, string> = {
  fire: 'bg-[var(--color-type-fire)]',
  water: 'bg-[var(--color-type-water)]',
  grass: 'bg-[var(--color-type-grass)]',
  electric: 'bg-[var(--color-type-electric)]',
  ice: 'bg-[var(--color-type-ice)]',
  fighting: 'bg-[var(--color-type-fighting)]',
  poison: 'bg-[var(--color-type-poison)]',
  ground: 'bg-[var(--color-type-ground)]',
  flying: 'bg-[var(--color-type-flying)]',
  psychic: 'bg-[var(--color-type-psychic)]',
  bug: 'bg-[var(--color-type-bug)]',
  rock: 'bg-[var(--color-type-rock)]',
  ghost: 'bg-[var(--color-type-ghost)]',
  dragon: 'bg-[var(--color-type-dragon)]',
  dark: 'bg-[var(--color-type-dark)]',
  steel: 'bg-[var(--color-type-steel)]',
  fairy: 'bg-[var(--color-type-fairy)]',
  normal: 'bg-[var(--color-type-normal)]',
};

function PokemonCard({
  id,
  name,
  sprite,
  variant,
  customName,
  priority = false,
  lazyLoad = false,
}: PokemonCardProps) {
  const { gbUrl, artworkUrl } = getSpriteUrls(id);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImageError = () => {
    if (!imgFailed) {
      setImgFailed(true);
    }
  };

  const to =
    variant === 'home'
      ? `/pokemon/${id}`
      : `/my-pokemon/${id}?name=${encodeURIComponent(customName || '')}`;

  const borderColor =
    variant === 'myPokemon'
      ? 'border-green-500 dark:border-green-600'
      : 'border-gray-200 dark:border-gray-700';

  const bgColor =
    variant === 'myPokemon'
      ? 'bg-green-50 dark:bg-green-900/20'
      : 'bg-white dark:bg-gray-800';

  return (
    <Link
      to={to}
      className={`
        block ${bgColor} ${borderColor} border-2 rounded-xl p-4
        hover:shadow-lg hover:scale-105 hover:-translate-y-1
        focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
        transition-all duration-200
        animate-[fade-in_0.3s_ease-out]
      `}
    >
      <div className="flex flex-col items-center text-center">
        {/* Pokemon sprite — Game Boy (3 KB) / artwork PNG fallback */}
        <img
          src={imgFailed ? artworkUrl : sprite}
          alt={customName || name}
          onError={handleImageError}
          width={96}
          height={96}
          className="w-24 h-24 object-contain animate-[float_2s_ease-in-out_infinite]"
          loading={lazyLoad ? 'lazy' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
        />

        {variant === 'myPokemon' && customName && (
          <div className="mt-3 font-bold text-lg text-gray-900 dark:text-gray-100">
            {customName}
          </div>
        )}

        <div className={`
          ${variant === 'myPokemon' ? 'text-sm text-gray-600 dark:text-gray-400' : 'mt-3 font-medium text-gray-900 dark:text-gray-100'}
          capitalize
        `}>
          {name}
        </div>

        <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
          #{id.toString().padStart(3, '0')}
        </div>
      </div>
    </Link>
  );
}

export default memo(PokemonCard);
