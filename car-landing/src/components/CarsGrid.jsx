function CarCard({ car }) {
  const isGood = car.status === 'good';

  return (
    <article className="flex flex-col">
      {/* Фото на сером фоне — как на макете */}
      <div className="relative w-full aspect-[16/10] bg-[#F9FAFB] rounded-xl overflow-hidden mb-3">
        <img
          src={car.image}
          alt={car.name}
          className="absolute inset-0 w-full h-full object-contain p-2"
        />
        {/* Кнопка "..." */}
        <button
          className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-200 transition z-10"
          aria-label="Меню"
        >
          <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
          </svg>
        </button>
      </div>

      {/* Текст под фото (на белом фоне) */}
      <div className="flex-1 flex flex-col px-1">
        <h3 className="font-semibold text-gray-900 text-[15px] truncate">{car.name}</h3>
        <p className="mt-1 text-xs text-gray-400 truncate">WDB {car.vin}</p>

        <div className="mt-auto pt-4 flex items-center justify-between">
          {/* Бейдж дней */}
          <span
            className={`px-2.5 py-1 text-xs font-medium rounded-md flex items-center gap-1.5 ${
              isGood
                ? 'bg-green-100/60 text-green-600'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            {isGood && (
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {car.days}
          </span>

          <span className="text-xs text-gray-400">{car.daysLeft}</span>
        </div>
      </div>
    </article>
  );
}

export default function CarsGrid({ cars }) {
  return (
    <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}