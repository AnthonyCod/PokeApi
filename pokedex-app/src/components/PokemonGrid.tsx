import type React from 'react';
import { useEffect, useState } from 'react';
import { getPokemonDetail } from '../api/pokemon';
import { usePokemonList } from '../hooks/usePokemonList';
import PokemonCard from './PokemonCard';
import LoadingSkeleton from './LoadingSkeleton';
import type { PokemonDetail } from '../types/pokemon';
import clsx from 'clsx';

interface PokemonGridProps {
  selectedName: string | null;
  onSelect: (name: string) => void;
}

const PokemonGrid: React.FC<PokemonGridProps> = ({ selectedName, onSelect }) => {
  const { data, isLoading, isError, page, setPage, totalPages } = usePokemonList();
  const [pokemonDetails, setPokemonDetails] = useState<PokemonDetail[]>([]);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    if (!data?.results) return;

    let cancelled = false;
    setDetailsLoading(true);

    const fetchDetails = async () => {
      const details = await Promise.all(
        data.results.map((p) => getPokemonDetail(p.name))
      );
      if (!cancelled) {
        setPokemonDetails(details);
        setDetailsLoading(false);
      }
    };

    fetchDetails().catch(() => {
      if (!cancelled) setDetailsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [data?.results]);

  if (isError) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <p className="text-lg font-bold text-red-400">¡Error de conexión!</p>
          <p className="text-sm text-gray-500 mt-2">
            No se pudieron cargar los Pokémon. Intenta de nuevo.
          </p>
          <button
            onClick={() => setPage(1)}
            className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  const loading = isLoading || detailsLoading;

  return (
    <div>
      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <LoadingSkeleton key={`skeleton-${i}`} />
            ))
          : pokemonDetails.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                isSelected={pokemon.name === selectedName}
                onSelect={onSelect}
              />
            ))}
      </div>

      {/* Pagination */}
      {!loading && data && (
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className={clsx(
              'px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
              page === 1
                ? 'bg-gray-800/40 text-gray-600 cursor-not-allowed'
                : 'bg-gray-800 text-gray-200 hover:bg-gray-700 hover:text-white active:scale-95'
            )}
          >
            ← Anterior
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-white">{page}</span>
            <span className="text-xs text-gray-500">de</span>
            <span className="text-sm font-bold text-gray-400">{totalPages}</span>
          </div>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page >= totalPages}
            className={clsx(
              'px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
              page >= totalPages
                ? 'bg-gray-800/40 text-gray-600 cursor-not-allowed'
                : 'bg-gray-800 text-gray-200 hover:bg-gray-700 hover:text-white active:scale-95'
            )}
          >
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
};

export default PokemonGrid;
