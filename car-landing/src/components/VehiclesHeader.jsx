export default function VehiclesHeader() {
  return (
    <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
      <div className="flex items-center gap-3">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Vehicles</h1>
        <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded">256</span>
      </div>

      <div className="flex items-center gap-3">
        <button className="w-9 h-9 flex items-center justify-center rounded-lg border border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          <img src="/assets/avatar.png" alt="John Doe" className="w-9 h-9 rounded-full object-cover bg-gray-200" />
          <span className="text-sm font-medium hidden sm:inline">John Doe</span>
        </div>

        <button className="flex items-center gap-1 text-sm text-gray-700 px-2 py-1 rounded hover:bg-gray-100">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="9" strokeWidth={1.5}/>
            <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" strokeWidth={1.5}/>
          </svg>
          En
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
          </svg>
        </button>
      </div>
    </div>
  );
}