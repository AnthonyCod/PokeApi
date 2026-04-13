import type React from 'react';
import { getTypeColor } from '../utils/typeColors';
import clsx from 'clsx';

interface TypeBadgeProps {
  typeName: string;
}

const TypeBadge: React.FC<TypeBadgeProps> = ({ typeName }) => {
  const colors = getTypeColor(typeName);

  return (
    <span
      className={clsx(
        'inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider',
        colors.bg,
        colors.text
      )}
    >
      {typeName}
    </span>
  );
};

export default TypeBadge;
