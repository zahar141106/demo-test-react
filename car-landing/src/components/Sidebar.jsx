import { useLanguage } from '../i18n/LanguageContext';
import { cars as initialCars } from '../data/cars';


const menu = [
  { id: 'profile',  key: 'sidebar.profile',  icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
  { id: 'vehicles', key: 'sidebar.vehicles', icon: 'M3 13l2-5a2 2 0 012-1h10a2 2 0 012 1l2 5M3 13v4a1 1 0 001 1h1a1 1 0 001-1v-1h12v1a1 1 0 001 1h1a1 1 0 001-1v-4M3 13h18' },
  { id: 'setting',  key: 'sidebar.setting',  icon: 'M12 8a4 4 0 100 8 4 4 0 000-8zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33h0a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51h0a1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v0a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z' },
];

export default function Sidebar({ open, onClose }) {
  const { t } = useLanguage();

  return (
    <aside className={`
      fixed top-0 left-0 h-screen w-64 z-40
      bg-gradient-to-b from-sidebar-from to-sidebar-to text-white
      flex flex-col transition-transform duration-300
      ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
    `}>
      <div className="px-6 py-5 border-b border-white/10 relative">
        <div className="flex items-center gap-2">
          <span className="text-brand-red text-xl">✦</span>
          <span className="font-semibold">{t('sidebar.logo')}</span>
        </div>
        <button onClick={onClose} className="lg:hidden absolute top-5 right-4" aria-label="Закрыть">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="px-6 py-4 text-sm text-white/60">{t('sidebar.demo')}</div>

      <nav className="px-3 mt-2">
        <ul className="space-y-1">
          {menu.map((m) => {
            const active = m.id === 'vehicles';
            return (
              <li key={m.id}>
                <a href={`#${m.id}`} onClick={onClose}
                   className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                     active
                       ? 'bg-white/10 text-white border-l-2 border-brand-red'
                       : 'text-white/60 hover:bg-white/5 hover:text-white'
                   }`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d={m.icon} />
                  </svg>
                  {t(m.key)}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
  onClick={() => {
    if (confirm('Сбросить данные к демо?')) {
      localStorage.removeItem('app.cars');
      window.location.reload();
    }
  }}
  className="mx-3 mb-3 px-3 py-2 text-xs text-white/50 hover:text-white/80 hover:bg-white/5 rounded-lg transition text-left"
>
  Сбросить демо-данные
</button>

      <div className="mt-auto h-32 bg-[radial-gradient(circle_at_30%_80%,rgba(228,0,43,0.15),transparent_60%)]" />
    </aside>
  );
}