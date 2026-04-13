import axios from 'axios';
import type {
  PokemonListResponse,
  PokemonDetail,
  PokemonSpecies,
  EvolutionChainResponse,
} from '../types/pokemon';

const api = axios.create({
  baseURL: import.meta.env.VITE_POKEAPI_BASE_URL || 'https://pokeapi.co/api/v2',
});

export const getPokemonList = async (
  limit: number,
  offset: number
): Promise<PokemonListResponse> => {
  const { data } = await api.get<PokemonListResponse>('/pokemon', {
    params: { limit, offset },
  });
  return data;
};

export const getPokemonDetail = async (
  nameOrId: string | number
): Promise<PokemonDetail> => {
  const { data } = await api.get<PokemonDetail>(`/pokemon/${nameOrId}`);
  return data;
};

export const getPokemonSpecies = async (
  id: number
): Promise<PokemonSpecies> => {
  const { data } = await api.get<PokemonSpecies>(`/pokemon-species/${id}`);
  return data;
};

export const getEvolutionChain = async ( // llama url de evolucion
  url: string
): Promise<EvolutionChainResponse> => {
  const { data } = await axios.get<EvolutionChainResponse>(url);
  return data;
};
