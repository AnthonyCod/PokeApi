import { useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './queryClient';
import PokemonGrid from './components/PokemonGrid';
import PokemonDetailPanel from './components/PokemonDetail';

function App() {
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-950 text-white font-sans">
        {/* Header */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-gray-950/80 border-b border-gray-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
            {/* Pokéball icon */}
            <div className="relative w-10 h-10 shrink-0">
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-red-500 to-red-600 shadow-lg shadow-red-500/20" />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 rounded-b-full bg-white" />
              <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-gray-900 -translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white border-[3px] border-gray-900 z-10" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight bg-gradient-to-r from-red-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                Pokédex
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium tracking-wider uppercase">
                Explora el mundo Pokémon
              </p>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left: Grid */}
            <div className="flex-1 min-w-0">
              <PokemonGrid
                selectedName={selectedPokemon}
                onSelect={setSelectedPokemon}
              />
            </div>

            {/* Right: Detail */}
            <div className="w-full lg:w-[380px] shrink-0">
              <PokemonDetailPanel
                selectedName={selectedPokemon}
                onSelect={setSelectedPokemon}
              />
            </div>
          </div>
        </main>

      </div>
    </QueryClientProvider>
  );
}

export default App;
