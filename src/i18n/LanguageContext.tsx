import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { playClick } from '../utils/sound';
import { AppLang, TRANSLATIONS, TranslationBundle } from './translations';

interface LanguageContextValue {
  lang: AppLang;
  setLang: (next: AppLang) => void;
  t: TranslationBundle;
}

const STORAGE_KEY = 'nooki_lang';

function readInitialLang(): AppLang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => undefined,
  t: TRANSLATIONS.en,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLang>(() => readInitialLang());

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: AppLang) => {
    playClick();
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export const LanguageToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center p-0.5 rounded-full bg-white/85 backdrop-blur-md border border-ink/12 shadow-[0_4px_12px_rgba(48,59,73,0.06)] ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-bold transition-colors cursor-pointer ${
          lang === 'en' ? 'bg-[#E58A75] text-white shadow-xs' : 'text-ink/70 hover:text-ink'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-bold transition-colors cursor-pointer ${
          lang === 'id' ? 'bg-[#E58A75] text-white shadow-xs' : 'text-ink/70 hover:text-ink'
        }`}
      >
        ID
      </button>
    </div>
  );
};
