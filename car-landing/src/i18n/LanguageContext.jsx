import { createContext, useContext, useState, useMemo } from 'react';
import { translations } from './translations';

const LanguageContext = createContext(null);

// Правила плюрализации
function pluralCategory(lang, n) {
  if (lang === 'Ru') {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'one';
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'few';
    return 'many';
  }
  return n === 1 ? 'one' : 'other';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('app.lang');
      if (saved && translations[saved]) return saved;
    }
    return 'En';
  });

  const setLang = (next) => {
    if (!translations[next]) return;
    setLangState(next);
    try { localStorage.setItem('app.lang', next); } catch {}
  };

  // t('key', { var: value })
  const t = useMemo(() => {
    return (key, vars = {}) => {
      const dict = translations[lang];
      const fallback = translations.En;
      let str = dict[key] ?? fallback[key] ?? key;
      Object.entries(vars).forEach(([k, v]) => {
        str = str.split(`{${k}}`).join(String(v));
      });
      return str;
    };
  }, [lang]);

  // tp('card.daysLeft', 3) → 'card.daysLeft.few'
  const tp = useMemo(() => {
    return (keyBase, n, vars = {}) => {
      const category = pluralCategory(lang, n);
      const key = `${keyBase}.${category}`;
      const dict = translations[lang];
      const fallback = translations.En;
      let str =
        dict[key] ??
        dict[`${keyBase}.other`] ??
        fallback[`${keyBase}.other`] ??
        key;
      const allVars = { n, ...vars };
      Object.entries(allVars).forEach(([k, v]) => {
        str = str.split(`{${k}}`).join(String(v));
      });
      return str;
    };
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t, tp }), [lang, t, tp]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}