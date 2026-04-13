import type React from 'react';
import type { FlatEvolution } from '../types/pokemon';
import clsx from 'clsx';

interface EvolutionChainProps {
  chain: FlatEvolution[];
  currentName: string;
  onSelect: (name: string) => void;
}

const EvolutionChain: React.FC<EvolutionChainProps> = ({
  chain,
  currentName,
  onSelect,
}) => {
  if (chain.length <= 1) return null;

  return (
    <div className="mt-6">
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
        Cadena de Evolución
      </h3>
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {chain.map((evo, index) => (
          <div key={evo.name} className="flex items-center gap-2 shrink-0">
            {index > 0 && (
              <svg
                className="w-5 h-5 text-gray-500 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            )}
            <button
              onClick={() => onSelect(evo.name)}
              className={clsx(
                'flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200',
                'hover:bg-gray-700/50 cursor-pointer',
                evo.name === currentName
                  ? 'bg-gray-700/60 ring-1 ring-indigo-500/50'
                  : 'bg-transparent'
              )}
            >
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${evo.id}.png`}
                alt={`Sprite de ${evo.name}`}
                loading="lazy"
                className="w-14 h-14 object-contain"
              />
              <span
                className={clsx(
                  'text-xs font-semibold capitalize',
                  evo.name === currentName ? 'text-indigo-400' : 'text-gray-400'
                )}
              >
                {evo.name}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvolutionChain;
