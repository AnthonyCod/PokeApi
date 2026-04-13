import type { ChainLink, FlatEvolution } from '../types/pokemon';

function extractIdFromUrl(url: string): number {
  const segments = url.replace(/\/$/, '').split('/');
  return Number(segments[segments.length - 1]);
}

export function flattenChain(chain: ChainLink): FlatEvolution[] {
  const result: FlatEvolution[] = [];

  const traverse = (node: ChainLink) => {
    result.push({
      name: node.species.name,
      id: extractIdFromUrl(node.species.url),
    });
    node.evolves_to.forEach(traverse);
  };

  traverse(chain);

  return result;
}
