'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'

function SuccessContent() {
  const searchParams = useSearchParams()
  const code = searchParams.get('code')
  const pin = searchParams.get('pin')

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full bg-white p-8 rounded-lg shadow border border-green-100 text-center">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
          ✓
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Denuncia Enviada</h2>
        <p className="text-gray-600 mb-8">
          Tu comunicación se ha registrado en el Canal de Denuncias con éxito. Guarda estos datos, son la única forma de consultar el estado de tu expediente.
        </p>
        
        <div className="bg-gray-50 p-6 rounded-md border border-gray-200 grid grid-cols-2 gap-4 mb-8">
          <div>
            <span className="block text-sm text-gray-500 mb-1">Código de Seguimiento</span>
            <span className="block text-xl font-mono font-bold text-gray-900 tracking-wider bg-white p-2 border rounded">{code}</span>
          </div>
          <div>
            <span className="block text-sm text-gray-500 mb-1">PIN de Acceso</span>
            <span className="block text-xl font-mono font-bold text-gray-900 tracking-wider bg-white p-2 border rounded">{pin}</span>
          </div>
        </div>

        <div className="text-red-600 text-sm mb-8 font-medium bg-red-50 p-4 border border-red-100 rounded">
          ⚠️ MUY IMPORTANTE: Guarda el Código y el PIN ahora. No volverán a mostrarse en ningún lugar ni podrán regenerarse.
        </div>

        <Link href="/" className="inline-block text-blue-600 font-medium hover:underline">
          Volver a Inicio
        </Link>
      </div>
    </div>
  )
}

export default function ReportSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Generando identificadores...</div>}>
      <SuccessContent />
    </Suspense>
  )
}
