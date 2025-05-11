const ProductCardSkeleton = () => {
    return (
      <div className="group w-75 overflow-hidden shadow-md rounded-3xl dark:bg-slate-700 dark:border-none border-gray-200 py-0 animate-pulse">
        <div className="p-4">
          {/* Badge Skeleton */}
          <div className="h-6 w-24 bg-gray-300 dark:bg-gray-600 rounded-full mb-4"></div>
  
          {/* Image Skeleton */}
          <div className="flex justify-center p-2">
            <div className="relative h-32 w-full">
              <div
                className="relative h-32 mx-auto bg-gray-300 dark:bg-gray-600 rounded-lg"
                style={{ width: "140px" }}
              ></div>
            </div>
          </div>
        </div>
  
        <div className="bg-emerald-100 p-5 transition-colors duration-300 rounded-3xl group-hover:bg-emerald-200 hover:bg-emerald-200">
          <div className="p-0">
            {/* Title Skeleton */}
            <div className="h-4 w-3/4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
          </div>
          <div className="p-0 flex justify-between">
            {/* Subtitle Skeleton */}
            <div className="h-4 w-1/2 bg-gray-300 dark:bg-gray-600 rounded"></div>
            {/* Wishlist Button Skeleton */}
            <div className="h-8 w-8 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          </div>
        </div>
      </div>
    );
  };
  
  export default ProductCardSkeleton;