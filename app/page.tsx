import Link from 'next/link'
import { LanguageSelector } from '@/components/ui/LanguageSelector'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>
      <div className="max-w-md w-full space-y-8 text-center bg-white p-10 rounded-xl shadow-lg border border-gray-100">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Portal del Empleado</h1>
          <p className="mt-4 text-sm text-gray-500">
            Espacio corporativo seguro para la gestión de recursos humanos y ética profesional.
          </p>
        </div>
        
        <div className="mt-8 space-y-4">
          <Link 
            href="/login" 
            className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-colors"
          >
            🏢 Acceso Privado Empleados
          </Link>

          <div className="pt-6 mt-6 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider font-semibold">Acceso Público</p>
            <Link 
              href="/reports/new" 
              className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 shadow-sm transition-colors"
            >
              📢 Canal Ético y de Denuncias
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
