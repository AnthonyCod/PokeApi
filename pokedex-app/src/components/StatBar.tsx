import type React from 'react';
import clsx from 'clsx';

interface StatBarProps {
  name: string;
  value: number;
}

const statLabels: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SP.ATK',
  'special-defense': 'SP.DEF',
  speed: 'SPD',
};

const StatBar: React.FC<StatBarProps> = ({ name, value }) => {
  const percentage = Math.min((value / 255) * 100, 100);
  const label = statLabels[name] ?? name.toUpperCase();

  const barColor = clsx({
    'bg-red-500': value < 50,
    'bg-yellow-500': value >= 50 && value < 80,
    'bg-emerald-500': value >= 80,
  });

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold text-gray-400 w-14 text-right shrink-0">
        {label}
      </span>
      <span className="text-xs font-bold text-gray-200 w-8 text-right shrink-0">
        {value}
      </span>
      <div className="flex-1 h-2.5 bg-gray-700/60 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-700 ease-out', barColor)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default StatBar;
