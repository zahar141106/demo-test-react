import { useLanguage } from '../i18n/LanguageContext';

export default function VehiclesHeader({ total, onAddVehicle }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
      <div className="flex items-center gap-3">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">{t('header.title')}</h1>
        <span className="px-2 py-0.5 text-xs font-medium bg-gray-100 text-gray-600 rounded">
          {total}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onAddVehicle}
          className="w-9 h-9 flex items-center justify-center rounded-lg border border-brand-red text-brand-red hover:bg-brand-red hover:text-white transition"
          aria-label="Добавить"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}assets/avatar.png`} alt={t('header.profile')} className="w-9 h-9 rounded-full object-cover bg-gray-200" />
          <span className="text-sm font-medium hidden sm:inline">{t('header.profile')}</span>
        </div>

        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
          {['En', 'Ru'].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-2.5 py-1 text-xs rounded-md transition ${
                lang === l
                  ? 'bg-white shadow text-gray-900 font-medium'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}