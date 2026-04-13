import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPokemonList } from '../api/pokemon';
import type { PokemonListResponse } from '../types/pokemon';

const LIMIT = 20;

export function usePokemonList() {
  const [page, setPage] = useState(1);
  const offset = (page - 1) * LIMIT;

  const { data, isLoading, isError } = useQuery<PokemonListResponse>({
    queryKey: ['pokemon-list', page],
    queryFn: () => getPokemonList(LIMIT, offset),
  });

  const totalPages = data ? Math.ceil(data.count / LIMIT) : 0;

  return {
    data,
    isLoading,
    isError,
    page,
    setPage,
    totalPages,
  };
}
