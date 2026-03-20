'use client'

import { useTranslation } from '@/modules/i18n/I18nProvider'
import { LanguageSelector } from '@/components/ui/LanguageSelector'

export default function SupervisorDashboard() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Panel de Supervisor</h1>
          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <button className="text-sm text-red-600 hover:text-red-800">{t('auth.logout')}</button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-8">
        <section className="bg-white shadow-sm rounded-lg border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-medium text-gray-900">Solicitudes del Equipo Pendientes</h2>
            <p className="text-sm text-gray-500">Revisa y aprueba permisos de las personas a tu cargo.</p>
          </div>
          
          <div className="p-6 text-center text-gray-500 text-sm">
            No hay solicitudes pendientes en este momento.
          </div>
        </section>

        <section className="bg-white shadow-sm rounded-lg border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-medium text-gray-900">Onboarding del Equipo</h2>
            <p className="text-sm text-gray-500">Supervisa las tareas de bienvenida de los nuevos miembros.</p>
          </div>
          
          <div className="p-6 text-center text-gray-500 text-sm">
            No hay procesos de onboarding activos.
          </div>
        </section>
      </main>
    </div>
  )
}
