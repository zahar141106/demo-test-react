import { useLanguage } from '../i18n/LanguageContext';
import CarCardMenu from './CarCardMenu';

function CarCard({ car, onEdit, onDelete }) {
  const { t, tp } = useLanguage();
  const isGood = car.status === 'good';
  const isNoName = car.name === 'No name';

  return (
    <article className="flex flex-col">
      <div className="relative w-full aspect-[16/10] bg-[#F9FAFB] rounded-xl overflow-hidden mb-3">
        <img src={car.image} alt={car.name} className="absolute inset-0 w-full h-full object-contain p-2" />
        <div className="absolute top-3 right-3 z-10">
          <CarCardMenu
            onEdit={() => onEdit(car)}
            onDelete={() => onDelete(car)}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col px-1">
        <h3 className="font-semibold text-gray-900 text-[15px] truncate">
          {isNoName ? t('card.noName') : car.name}
        </h3>
        <p className="mt-1 text-xs text-gray-400 truncate">{car.vin}</p>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className={`px-2.5 py-1 text-xs font-medium rounded-md flex items-center gap-1.5 ${
            isGood ? 'bg-green-100/60 text-green-600' : 'bg-gray-100 text-gray-500'
          }`}>
            {isGood && (
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
            {car.days}
          </span>
          <span className="text-xs text-gray-400">
            {tp('card.daysLeft', car.daysLeftNum ?? 0)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function CarsGrid({ cars, onEdit, onDelete }) {
  return (
    <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}