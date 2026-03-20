'use client'

import { useTranslation } from '@/modules/i18n/I18nProvider'

export default function ComplianceDashboard() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col text-white">
      <header className="bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-bold text-red-400">Canal de Denuncias (Compliance)</h1>
          <button className="text-sm text-gray-400 hover:text-white">Cerrar sesión segura</button>
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-6">
        <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
          <h2 className="text-lg font-medium">Expedientes Activos</h2>
          <div className="mt-4 text-sm text-gray-400">
            No hay expedientes pendientes de revisar.
          </div>
        </div>
      </main>
    </div>
  )
}
