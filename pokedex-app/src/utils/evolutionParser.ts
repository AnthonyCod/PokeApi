import type { ChainLink, FlatEvolution } from '../types/pokemon';

function extractIdFromUrl(url: string): number {
  const segments = url.replace(/\/$/, '').split('/');
  return Number(segments[segments.length - 1]);
}

export function flattenChain(chain: ChainLink): FlatEvolution[] {
  const result: FlatEvolution[] = [];
  let current: ChainLink | undefined = chain;

  while (current) {
    result.push({
      name: current.species.name,
      id: extractIdFromUrl(current.species.url),
    });
    current = current.evolves_to.length > 0 ? current.evolves_to[0] : undefined;
  }

  return result;
}
