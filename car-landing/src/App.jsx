import { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import VehiclesHeader from './components/VehiclesHeader';
import FiltersBar from './components/FiltersBar';
import CarsGrid from './components/CarsGrid';
import Pagination from './components/Pagination';
import AddVehicleModal from './components/AddVehicleModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { cars as initialCars } from './data/cars';
import { useLanguage } from './i18n/LanguageContext';

export default function App() {
  const { t } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchVin, setSearchVin] = useState('');
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  const [cars, setCars] = useLocalStorage('app.cars', initialCars);

  const filteredCars = useMemo(() => {
    const q = searchVin.replace(/\s+/g, '').toUpperCase();
    if (!q) return cars;
    return cars.filter((c) =>
      c.vin.replace(/\s+/g, '').toUpperCase().includes(q)
    );
  }, [searchVin, cars]);

  const totalPages = Math.max(1, Math.ceil(filteredCars.length / perPage));
  const safePage = Math.min(page, totalPages);
  const visibleCars = filteredCars.slice((safePage - 1) * perPage, safePage * perPage);

  const handleSearch = (value) => { setSearchVin(value); setPage(1); };
  const handlePerPage = (value) => { setPerPage(value); setPage(1); };

  const openAdd = () => { setEditingCar(null); setModalOpen(true); };
  const openEdit = (car) => { setEditingCar(car); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingCar(null); };

  const handleAddVehicle = (newCar) => {
    setCars((prev) => [{ id: Date.now(), ...newCar }, ...prev]);
    setPage(1);
  };

  const handleSaveVehicle = (updated) => {
    setCars((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleDeleteVehicle = (car) => {
    if (window.confirm(`${t('confirm.delete')}\n${car.name} — ${car.vin}`)) {
      setCars((prev) => prev.filter((c) => c.id !== car.id));
    }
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
        <div onClick={() => setSidebarOpen(false)} className="lg:hidden fixed inset-0 bg-black/40 z-30" />
      )}

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="lg:ml-64 bg-white rounded-2xl p-4 sm:p-6 lg:p-8 min-h-screen lg:min-h-[calc(100vh-3rem)] max-w-[1400px] mx-auto">
        <VehiclesHeader total={cars.length} onAddVehicle={openAdd} />

        <FiltersBar
          searchVin={searchVin}
          onSearch={handleSearch}
          perPage={perPage}
          onPerPage={handlePerPage}
          onAddVehicle={openAdd}
        />

        <CarsGrid
          cars={visibleCars}
          onEdit={openEdit}
          onDelete={handleDeleteVehicle}
        />

        <Pagination
          page={safePage}
          totalPages={totalPages}
          total={filteredCars.length}
          perPage={perPage}
          onPageChange={setPage}
        />
      </main>

      <AddVehicleModal
        open={modalOpen}
        onClose={closeModal}
        onAdd={handleAddVehicle}
        onSave={handleSaveVehicle}
        initialData={editingCar}
      />
    </div>
  );
}