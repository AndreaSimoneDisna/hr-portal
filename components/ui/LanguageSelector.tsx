'use client'

import { useTranslation } from '@/modules/i18n/I18nProvider'

export function LanguageSelector() {
  const { language, setLanguage } = useTranslation()

  return (
    <div className="flex items-center space-x-2 text-sm">
      <button 
        onClick={() => setLanguage('es')}
        className={`px-2 py-1 rounded transition-colors ${language === 'es' ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
      >
        ES
      </button>
      <span className="text-gray-300">|</span>
      <button 
        onClick={() => setLanguage('ca')}
        className={`px-2 py-1 rounded transition-colors ${language === 'ca' ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
      >
        CA
      </button>
    </div>
  )
}
