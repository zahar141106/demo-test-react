export default function Pagination() {
  return (
    <div className="flex items-center justify-between mt-6 flex-wrap gap-3">
      <p className="text-sm text-gray-500">Showing 9 out of 256</p>

      <div className="flex items-center gap-3 text-sm">
        <button disabled className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg disabled:opacity-40">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <span className="text-gray-700">1 of 28</span>
        <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg hover:bg-gray-50">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    </div>
  );
}