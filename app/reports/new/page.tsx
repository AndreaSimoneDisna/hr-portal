'use client'

import { useState } from 'react'
import { submitReport } from './actions'

export default function NewReportPage() {
  const [isAnonymous, setIsAnonymous] = useState(true)

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Canal Interno de Información</h2>
        <p className="text-gray-600 mb-8 text-center">
          Este canal permite comunicar de forma segura infracciones, irregularidades o incumplimientos normativos.
        </p>
        
        <form action={submitReport} className="space-y-6">
          <div className="flex items-center space-x-4 mb-6">
            <label className="flex items-center">
              <input 
                type="radio" 
                name="is_anonymous" 
                value="true" 
                checked={isAnonymous} 
                onChange={() => setIsAnonymous(true)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Denuncia Anónima</span>
            </label>
            <label className="flex items-center">
              <input 
                type="radio" 
                name="is_anonymous" 
                value="false" 
                checked={!isAnonymous} 
                onChange={() => setIsAnonymous(false)}
                className="text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Denuncia Identificada</span>
            </label>
          </div>

          {!isAnonymous && (
            <div className="bg-blue-50 p-4 border border-blue-100 rounded-md grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                <input type="text" name="full_name" required={!isAnonymous} className="w-full px-3 py-2 border rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" name="email" required={!isAnonymous} className="w-full px-3 py-2 border rounded-md" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
            <select name="category" required className="w-full px-3 py-2 border rounded-md">
              <option value="">Seleccione una categoría</option>
              <option value="acoso">Acoso o discriminación</option>
              <option value="fraude">Fraude o corrupción</option>
              <option value="seguridad">Seguridad y salud laboral</option>
              <option value="otros">Otros incumplimientos normativos</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción detallada de los hechos</label>
            <textarea name="description" rows={5} required className="w-full px-3 py-2 border rounded-md"></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha aproximada del incidente</label>
              <input type="date" name="incident_date" className="w-full px-3 py-2 border rounded-md" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Personas implicadas</label>
              <input type="text" name="involved_people" className="w-full px-3 py-2 border rounded-md" />
            </div>
          </div>

          <div className="pt-4 border-t">
            <button type="submit" className="w-full bg-blue-600 text-white font-medium py-3 px-4 rounded-md hover:bg-blue-700 transition">
              Enviar Comunicación Segura
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
