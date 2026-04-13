export interface PokemonListItem { //listar pokemon - nombre / link informacion completa
  name: string;
  url: string;
}

export interface PokemonListResponse { // lista de pokemones con siguiente y atras
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonType { // tipo pokemon, fuego, agua, etc
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat { // valor de la barra / ataque, defensa, velocidad, etc
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility { // Habilidades especiales, fuego o agua, etc
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonDetail { // detalles pokemon - carta general
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: { // imagenes
    front_default: string | null;
    other: {
      'official-artwork': {
        front_default: string | null;
      };
    };
  };
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
}

export interface PokemonSpecies { // cadena evolucion
  evolution_chain: {
    url: string;
  };
}

export interface ChainLink { // recursiva a evolucion
  species: {
    name: string;
    url: string;
  };
  evolves_to: ChainLink[];
}

export interface EvolutionChainResponse { // recorrer el arbol
  chain: ChainLink;
}

export interface FlatEvolution { // parseo final del arbol a una lista simple
  name: string;
  id: number;
}