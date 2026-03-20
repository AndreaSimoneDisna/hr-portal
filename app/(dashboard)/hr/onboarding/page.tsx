import { LanguageSelector } from '@/components/ui/LanguageSelector'

export default function OnboardingHRPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Gestión de Onboarding</h1>
          <LanguageSelector />
        </div>
      </header>
      
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full space-y-6">
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-medium">Procesos de Plantilla Activos</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">Nuevo Proceso Oboarding</button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8 text-center">
          <p className="text-gray-500">Inicia un onboarding para un nuevo empleado aquí.</p>
        </div>

      </main>
    </div>
  )
}
