import { createContext, useContext, useState } from 'react';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [locale, setLocale] = useState('fr');

  const toggle = () => setLocale(l => l === 'fr' ? 'en' : 'fr');

  return (
    <LangContext.Provider value={{ locale, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
