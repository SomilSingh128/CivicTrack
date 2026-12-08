const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse rounded-lg bg-civic-100 ${className}`} />
);

export const CardSkeleton = () => (
  <div className="card space-y-3">
    <Skeleton className="h-4 w-1/3" />
    <Skeleton className="h-6 w-2/3" />
    <Skeleton className="h-3 w-full" />
    <Skeleton className="h-3 w-5/6" />
  </div>
);

export default Skeleton;
