'use client'

import { useTranslation } from '@/modules/i18n/I18nProvider'
import { LanguageSelector } from '@/components/ui/LanguageSelector'

export default function HRDashboard() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Panel de RRHH</h1>
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <button className="text-sm text-red-600 hover:text-red-800">{t('auth.logout')}</button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md">
            <h3 className="text-lg font-semibold text-gray-800">Aprobación Final</h3>
            <p className="text-sm text-gray-500">Permisos pendientes de revisión final.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md">
            <h3 className="text-lg font-semibold text-gray-800">Exportar (Odoo)</h3>
            <p className="text-sm text-gray-500">Genera ficheros para el ERP.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md">
            <h3 className="text-lg font-semibold text-gray-800">Gestión de Onboarding</h3>
            <p className="text-sm text-gray-500">Alta y seguimiento de plantillas.</p>
          </div>
        </div>

      </main>
    </div>
  )
}
