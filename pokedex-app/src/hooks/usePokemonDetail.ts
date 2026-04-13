import { useQuery } from '@tanstack/react-query';
import {
  getPokemonDetail,
  getPokemonSpecies,
  getEvolutionChain,
} from '../api/pokemon';
import { flattenChain } from '../utils/evolutionParser';
import type { PokemonDetail, FlatEvolution } from '../types/pokemon';

interface PokemonDetailData {
  pokemon: PokemonDetail;
  evolutionChain: FlatEvolution[];
}

export function usePokemonDetail(selectedName: string | null) {
  const { data, isLoading, isError } = useQuery<PokemonDetailData>({
    queryKey: ['pokemon-detail', selectedName],
    queryFn: async (): Promise<PokemonDetailData> => {
      const pokemon = await getPokemonDetail(selectedName!);
      const species = await getPokemonSpecies(pokemon.id);
      const evolution = await getEvolutionChain(species.evolution_chain.url);
      const evolutionChain = flattenChain(evolution.chain);

      return { pokemon, evolutionChain };
    },
    enabled: !!selectedName,
  });

  return {
    pokemonDetail: data?.pokemon ?? null,
    evolutionChain: data?.evolutionChain ?? [],
    isLoading,
    isError,
  };
}
