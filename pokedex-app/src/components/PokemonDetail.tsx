import type React from 'react';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import StatBar from './StatBar';
import TypeBadge from './TypeBadge';
import EvolutionChain from './EvolutionChain';
import { getTypeColor } from '../utils/typeColors';
import clsx from 'clsx';

interface PokemonDetailProps {
  selectedName: string | null;
  onSelect: (name: string) => void;
}

const PokemonDetailPanel: React.FC<PokemonDetailProps> = ({
  selectedName,
  onSelect,
}) => {
  const { pokemonDetail, evolutionChain, isLoading, isError } =
    usePokemonDetail(selectedName);

  if (!selectedName) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-gray-500">
        <svg
          className="w-20 h-20 mb-4 opacity-30"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <p className="text-lg font-semibold">Selecciona un Pokémon</p>
        <p className="text-sm text-gray-600 mt-1">
          Haz clic en una tarjeta para ver sus detalles
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-gray-700 border-t-indigo-500 rounded-full animate-spin" />
          <p className="text-sm text-gray-400">Cargando detalles...</p>
        </div>
      </div>
    );
  }

  if (isError || !pokemonDetail) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px] text-red-400">
        <div className="text-center">
          <p className="text-lg font-bold">¡Error!</p>
          <p className="text-sm mt-1">No se pudieron cargar los detalles</p>
        </div>
      </div>
    );
  }

  const artworkUrl =
    pokemonDetail.sprites.other['official-artwork'].front_default ??
    pokemonDetail.sprites.front_default ??
    '';

  const primaryType = pokemonDetail.types[0]?.type.name ?? 'normal';
  const colors = getTypeColor(primaryType);
  const heightM = (pokemonDetail.height / 10).toFixed(1);
  const weightKg = (pokemonDetail.weight / 10).toFixed(1);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 h-full">
      {/* Background gradient based on type */}
      <div
        className={clsx(
          'absolute inset-0 bg-gradient-to-br opacity-10',
          colors.gradient
        )}
      />

      <div className="relative p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="text-xs font-bold text-gray-500 tracking-widest">
            #{String(pokemonDetail.id).padStart(3, '0')}
          </span>
          <h2 className="text-3xl font-extrabold text-white capitalize mt-1">
            {pokemonDetail.name}
          </h2>
          <div className="flex justify-center gap-2 mt-3">
            {pokemonDetail.types.map((t) => (
              <TypeBadge key={t.type.name} typeName={t.type.name} />
            ))}
          </div>
        </div>

        {/* Artwork */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div
              className={clsx(
                'absolute inset-0 rounded-full blur-3xl opacity-20',
                colors.bg
              )}
            />
            <img
              src={artworkUrl}
              alt={`Artwork oficial de ${pokemonDetail.name}`}
              className="relative w-48 h-48 object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Physical info */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-900/40 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              Altura
            </p>
            <p className="text-lg font-bold text-white mt-1">{heightM} m</p>
          </div>
          <div className="bg-gray-900/40 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              Peso
            </p>
            <p className="text-lg font-bold text-white mt-1">{weightKg} kg</p>
          </div>
        </div>

        {/* Abilities */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
            Habilidades
          </h3>
          <div className="flex flex-wrap gap-2">
            {pokemonDetail.abilities.map((a) => (
              <span
                key={a.ability.name}
                className={clsx(
                  'px-3 py-1.5 bg-gray-900/40 rounded-lg text-xs font-semibold capitalize',
                  a.is_hidden ? 'text-purple-400 border border-purple-800/40' : 'text-gray-300'
                )}
              >
                {a.ability.name.replace('-', ' ')}
                {a.is_hidden && (
                  <span className="ml-1 text-[10px] text-purple-500">(oculta)</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mb-4">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">
            Estadísticas Base
          </h3>
          <div className="space-y-2.5">
            {pokemonDetail.stats.map((s) => (
              <StatBar
                key={s.stat.name}
                name={s.stat.name}
                value={s.base_stat}
              />
            ))}
          </div>
        </div>

        {/* Evolution chain */}
        <EvolutionChain
          chain={evolutionChain}
          currentName={pokemonDetail.name}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
};

export default PokemonDetailPanel;
