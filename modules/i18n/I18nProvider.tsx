'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

import es from '@/locales/es.json'
import ca from '@/locales/ca.json'

type Language = 'es' | 'ca'
type Dictionary = typeof es

interface I18nContextProps {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const dictionaries: Record<Language, Dictionary> = {
  es,
  ca,
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('es') // Default to 'es'

  useEffect(() => {
    // Check localStorage on mount
    const savedLang = localStorage.getItem('preferred_language') as Language
    if (savedLang && (savedLang === 'es' || savedLang === 'ca')) {
      setLanguageState(savedLang)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('preferred_language', lang)
    
    // Placeholder to sync with Supabase if authenticated:
    // fetch('/api/user/language', { method: 'POST', body: JSON.stringify({ language: lang }) })
  }

  // Basic dot-notation translation (e.g. 'common.save')
  const t = (key: string): string => {
    const keys = key.split('.')
    let value: any = dictionaries[language]
    for (const k of keys) {
      if (value === undefined) break
      value = value[k as keyof typeof value]
    }
    return typeof value === 'string' ? value : key
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error('useTranslation must be used within an I18nProvider')
  }
  return context
}
