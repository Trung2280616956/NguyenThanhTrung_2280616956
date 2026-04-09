import { memo } from 'react';

const Skeleton = memo(({ className = '' }) => (
  <div className={`animate-pulse bg-gray-200 rounded-lg ${className}`}>
    <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
    <div className="h-3 bg-gray-300 rounded w-5/6"></div>
  </div>
));

Skeleton.displayName = 'Skeleton';

export default Skeleton;

