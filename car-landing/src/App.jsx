import { useState } from 'react';
import Sidebar from './components/Sidebar';
import VehiclesHeader from './components/VehiclesHeader';
import FiltersBar from './components/FiltersBar';
import CarsGrid from './components/CarsGrid';
import Pagination from './components/Pagination';
import { cars } from './data/cars';

export default function App() {
  
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F0F0F0] lg:p-6">
      <button onClick={() => setSidebarOpen(true)}
              className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow"
              aria-label="Меню">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="lg:hidden fixed inset-0 bg-black/40 z-30" />
      )}

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="lg:ml-64 bg-white rounded-2xl p-4 sm:p-6 lg:p-8 min-h-screen lg:min-h-[calc(100vh-3rem)]">
        <VehiclesHeader />
        <FiltersBar />
        <CarsGrid cars={cars} />
        <Pagination />
      </main>
    </div>
    
  );
  
}
