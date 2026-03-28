function LoadingSkeleton() {
  return (
    <div className="animate-pulse bg-white shadow-md rounded-lg p-4">
      
      <div className="bg-gray-300 h-48 w-full rounded"></div>

      <div className="mt-4 h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="mt-2 h-3 bg-gray-300 rounded w-full"></div>
      <div className="mt-2 h-3 bg-gray-300 rounded w-1/2"></div>

    </div>
  );
};

export default LoadingSkeleton;