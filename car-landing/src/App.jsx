import { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import VehiclesHeader from './components/VehiclesHeader';
import FiltersBar from './components/FiltersBar';
import CarsGrid from './components/CarsGrid';
import Pagination from './components/Pagination';
import { cars as allCars } from './data/cars';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchVin, setSearchVin] = useState('');
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [lang, setLang] = useState('En');

  // 1. Фильтрация по VIN
  const filteredCars = useMemo(() => {
    const q = searchVin.trim().toUpperCase();
    if (!q) return allCars;
    return allCars.filter((c) => c.vin.toUpperCase().includes(q));
  }, [searchVin]);

  // 2. Сброс на 1-ю страницу при смене поиска/размера страницы
  // (делаем через useEffect или прямо в обработчиках — ниже)

  // 3. Пагинация
  const totalPages = Math.max(1, Math.ceil(filteredCars.length / perPage));
  const safePage = Math.min(page, totalPages);
  const visibleCars = filteredCars.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const handleSearch = (value) => {
    setSearchVin(value);
    setPage(1);
  };

  const handlePerPage = (value) => {
    setPerPage(value);
    setPage(1);
  };

  const handleAddVehicle = () => {
    alert('Форма добавления машины (TODO)');
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0] lg:p-6">
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow"
        aria-label="Меню"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/40 z-30"
        />
      )}

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="lg:ml-64 bg-white rounded-2xl p-4 sm:p-6 lg:p-8 min-h-screen lg:min-h-[calc(100vh-3rem)] max-w-[1400px] mx-auto">
        <VehiclesHeader
          total={allCars.length}
          lang={lang}
          onLangChange={setLang}
          onAddVehicle={handleAddVehicle}
        />

        <FiltersBar
          searchVin={searchVin}
          onSearch={handleSearch}
          perPage={perPage}
          onPerPage={handlePerPage}
          onAddVehicle={handleAddVehicle}
        />

        <CarsGrid cars={visibleCars} />

        <Pagination
          page={safePage}
          totalPages={totalPages}
          total={filteredCars.length}
          perPage={perPage}
          onPageChange={setPage}
        />
      </main>
    </div>
  );
}