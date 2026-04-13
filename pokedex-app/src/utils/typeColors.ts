export interface TypeColorConfig {
  bg: string;
  text: string;
  ring: string;
  gradient: string;
}

export const typeColors: Record<string, TypeColorConfig> = {
  fire:     { bg: 'bg-orange-500',  text: 'text-white',  ring: 'ring-orange-400', gradient: 'from-orange-500 to-red-600'     },
  water:    { bg: 'bg-blue-500',    text: 'text-white',  ring: 'ring-blue-400',   gradient: 'from-blue-500 to-cyan-600'      },
  grass:    { bg: 'bg-green-500',   text: 'text-white',  ring: 'ring-green-400',  gradient: 'from-green-500 to-emerald-600'  },
  electric: { bg: 'bg-yellow-400',  text: 'text-black',  ring: 'ring-yellow-300', gradient: 'from-yellow-400 to-amber-500'   },
  psychic:  { bg: 'bg-pink-500',    text: 'text-white',  ring: 'ring-pink-400',   gradient: 'from-pink-500 to-rose-600'      },
  ice:      { bg: 'bg-cyan-400',    text: 'text-black',  ring: 'ring-cyan-300',   gradient: 'from-cyan-400 to-sky-500'       },
  dragon:   { bg: 'bg-indigo-600',  text: 'text-white',  ring: 'ring-indigo-500', gradient: 'from-indigo-600 to-purple-700'  },
  dark:     { bg: 'bg-gray-800',    text: 'text-white',  ring: 'ring-gray-700',   gradient: 'from-gray-800 to-gray-900'      },
  fairy:    { bg: 'bg-pink-400',    text: 'text-white',  ring: 'ring-pink-300',   gradient: 'from-pink-400 to-rose-400'      },
  normal:   { bg: 'bg-gray-400',    text: 'text-black',  ring: 'ring-gray-300',   gradient: 'from-gray-400 to-stone-500'     },
  fighting: { bg: 'bg-red-700',     text: 'text-white',  ring: 'ring-red-600',    gradient: 'from-red-700 to-red-800'        },
  flying:   { bg: 'bg-sky-400',     text: 'text-white',  ring: 'ring-sky-300',    gradient: 'from-sky-400 to-indigo-400'     },
  poison:   { bg: 'bg-purple-600',  text: 'text-white',  ring: 'ring-purple-500', gradient: 'from-purple-600 to-purple-800'  },
  ground:   { bg: 'bg-amber-600',   text: 'text-white',  ring: 'ring-amber-500',  gradient: 'from-amber-600 to-amber-800'   },
  rock:     { bg: 'bg-yellow-700',  text: 'text-white',  ring: 'ring-yellow-600', gradient: 'from-yellow-700 to-amber-800'   },
  bug:      { bg: 'bg-lime-500',    text: 'text-black',  ring: 'ring-lime-400',   gradient: 'from-lime-500 to-green-600'     },
  ghost:    { bg: 'bg-purple-800',  text: 'text-white',  ring: 'ring-purple-700', gradient: 'from-purple-800 to-indigo-900'  },
  steel:    { bg: 'bg-slate-400',   text: 'text-black',  ring: 'ring-slate-300',  gradient: 'from-slate-400 to-gray-500'     },
};

export function getTypeColor(typeName: string): TypeColorConfig {
  return typeColors[typeName] ?? { bg: 'bg-gray-400', text: 'text-black', ring: 'ring-gray-300', gradient: 'from-gray-400 to-gray-500' };
}
