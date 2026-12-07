
export default function BookSkeleton() {
  return (
    <div className="w-full max-w-[240px] border rounded-xl p-3 shadow-sm bg-white animate-pulse flex flex-col">

      <div className="w-full h-56 mb-4 bg-gray-200 rounded-md" />

      <div className="h-5 bg-gray-200 rounded w-full mb-3" />

      <div className="h-4 bg-gray-200 rounded w-3/4 mb-4" />

      <div className="h-3 bg-gray-200 rounded w-1/2 mb-4" />

      <div className="h-4 bg-gray-200 rounded w-2/3 mb-4" />

      <div className="flex items-center justify-between mt-auto">
        <div className="h-6 w-16 bg-gray-200 rounded" />
        <div className="h-8 w-20 bg-gray-200 rounded" />
      </div>

    </div>
  );
}
