import type React from 'react';

const LoadingSkeleton: React.FC = () => {
  return (
    <div className="rounded-2xl bg-gray-800/50 p-4 animate-pulse">
      <div className="w-full aspect-square rounded-xl bg-gray-700/50 mb-4" />
      <div className="h-5 bg-gray-700/50 rounded-lg w-3/4 mx-auto mb-3" />
      <div className="flex justify-center gap-2">
        <div className="h-6 w-16 bg-gray-700/50 rounded-full" />
        <div className="h-6 w-16 bg-gray-700/50 rounded-full" />
      </div>
    </div>
  );
};

export default LoadingSkeleton;
