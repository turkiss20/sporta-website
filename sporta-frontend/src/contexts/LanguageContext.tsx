import React, { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/router'

interface LanguageContextType {
  language: string
  toggleLanguage: () => void
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState('en')
  const [isRTL, setIsRTL] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const { locale } = router
    if (locale) {
      setLanguage(locale)
      setIsRTL(locale === 'ar')
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    }
  }, [router])

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'ar' : 'en'
    router.push(router.pathname, router.asPath, { locale: newLanguage })
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}