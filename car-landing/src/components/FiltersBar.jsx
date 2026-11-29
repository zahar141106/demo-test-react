export default function FiltersBar() {
  return (
    <div className="flex items-center gap-3 flex-wrap mb-6">
      <div className="relative flex-1 min-w-[200px] max-w-xs">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
             fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"/>
        </svg>
        <input placeholder="Search VIN"
               className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-red/30" />
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span className="hidden sm:inline">Select vehicles per page:</span>
        <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white">
          <option>9</option>
          <option>18</option>
          <option>36</option>
        </select>
      </div>

      <button className="ml-auto flex items-center gap-2 px-4 py-2 bg-brand-red text-white text-sm font-medium rounded-lg hover:bg-red-700 transition">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeWidth={2} d="M12 4v16m8-8H4"/>
        </svg>
        Add vehicles
      </button>
    </div>
  );
}