import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../translations'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')

  const toggleLang = () => setLang((l) => (l === 'en' ? 'ur' : 'en'))

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en'
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
