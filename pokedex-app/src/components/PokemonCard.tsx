import React from 'react';
import TypeBadge from './TypeBadge';
import type { PokemonDetail } from '../types/pokemon';
import clsx from 'clsx';
import { getTypeColor } from '../utils/typeColors';

interface PokemonCardProps {
  pokemon: PokemonDetail;
  isSelected: boolean;
  onSelect: (name: string) => void;
}

const PokemonCard: React.FC<PokemonCardProps> = React.memo(
  ({ pokemon, isSelected, onSelect }) => {
    const artworkUrl =
      pokemon.sprites.other['official-artwork'].front_default ??
      pokemon.sprites.front_default ??
      '';

    const primaryType = pokemon.types[0]?.type.name ?? 'normal';
    const colors = getTypeColor(primaryType);

    return (
      <button
        id={`pokemon-card-${pokemon.id}`}
        onClick={() => onSelect(pokemon.name)}
        className={clsx(
          'group relative w-full rounded-2xl p-4 text-left transition-all duration-300',
          'bg-gray-800/60 backdrop-blur-sm border border-gray-700/50',
          'hover:scale-[1.03] hover:shadow-xl hover:shadow-black/30',
          'hover:border-gray-600/80 cursor-pointer',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900',
          isSelected && [
            'ring-2',
            colors.ring,
            'border-transparent shadow-lg shadow-black/40',
            'scale-[1.02]',
          ]
        )}
      >
        {/* Subtle gradient overlay */}
        <div
          className={clsx(
            'absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300',
            'bg-gradient-to-br',
            colors.gradient
          )}
        />

        {/* Pokémon number */}
        <span className="absolute top-3 right-3 text-xs font-bold text-gray-500 group-hover:text-gray-400 transition-colors">
          #{String(pokemon.id).padStart(3, '0')}
        </span>

        {/* Artwork */}
        <div className="relative w-full aspect-square flex items-center justify-center mb-3">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-700/20 rounded-xl" />
          <img
            src={artworkUrl}
            alt={`Artwork de ${pokemon.name}`}
            loading="lazy"
            className="relative z-10 w-4/5 h-4/5 object-contain drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300 group-hover:-translate-y-1"
          />
        </div>

        {/* Name */}
        <h3 className="text-center text-sm font-bold text-gray-100 capitalize mb-2 truncate">
          {pokemon.name}
        </h3>

        {/* Type badges */}
        <div className="flex justify-center gap-1.5 flex-wrap">
          {pokemon.types.map((t) => (
            <TypeBadge key={t.type.name} typeName={t.type.name} />
          ))}
        </div>
      </button>
    );
  }
);

PokemonCard.displayName = 'PokemonCard';

export default PokemonCard;
