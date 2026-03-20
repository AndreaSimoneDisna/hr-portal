'use client'

import { useTranslation } from '@/modules/i18n/I18nProvider'
import { LanguageSelector } from '@/components/ui/LanguageSelector'

export default function EmployeeDashboard() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">{t('navigation.dashboard')}</h1>
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <button className="text-sm text-red-600 hover:text-red-800">{t('auth.logout')}</button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
              📝
            </div>
            <h3 className="text-lg font-medium text-gray-900">{t('requests.newRequest')}</h3>
            <p className="text-sm text-gray-500 mt-1">Solicita permisos o notifica visitas médicas.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition">
            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4">
              📢
            </div>
            <h3 className="text-lg font-medium text-gray-900">{t('navigation.communications')}</h3>
            <p className="text-sm text-gray-500 mt-1">Noticias y avisos de RRHH.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition">
            <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-4">
              🛡️
            </div>
            <h3 className="text-lg font-medium text-gray-900 bg">{t('navigation.reports')}</h3>
            <p className="text-sm text-gray-500 mt-1">Informar incidentes o denuncias.</p>
          </div>
        </div>

        {/* Requests List */}
        <section className="bg-white shadow-sm rounded-lg border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-medium text-gray-900">{t('navigation.requests')}</h2>
            <button className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
              + {t('requests.newRequest')}
            </button>
          </div>
          
          <div className="p-6">
            <div className="text-center py-10">
              <p className="text-gray-500 text-sm">No tienes solicitudes recientes.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
