'use client'

import { useState } from 'react'
import { useTranslation } from '@/modules/i18n/I18nProvider'
import { submitRequest } from './actions'

export default function NewRequestPage() {
  const { t } = useTranslation()
  const [requestType, setRequestType] = useState<'leave' | 'medical_visit'>('leave')
  const [requestMode, setRequestMode] = useState<'days' | 'hours'>('days')

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-medium text-gray-900">{t('requests.newRequest')}</h2>
        </div>
        
        <div className="p-6">
          <form action={submitRequest} className="space-y-6">
            
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Solicitud</label>
                <select 
                  name="request_type"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value as any)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="leave">{t('requests.typeLeave')}</option>
                  <option value="medical_visit">{t('requests.typeMedical')}</option>
                </select>
              </div>

              {requestType === 'leave' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Modalidad</label>
                  <select 
                    name="request_mode"
                    value={requestMode}
                    onChange={(e) => setRequestMode(e.target.value as any)}
                    className="w-full px-3 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="days">{t('requests.modeDays')}</option>
                    <option value="hours">{t('requests.modeHours')}</option>
                  </select>
                </div>
              )}
            </div>

            {requestType === 'leave' && requestMode === 'days' && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha Inicio</label>
                  <input type="date" name="start_date" required className="w-full px-3 py-2 border rounded-md" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha Fin</label>
                  <input type="date" name="end_date" required className="w-full px-3 py-2 border rounded-md" />
                </div>
              </div>
            )}

            {requestType === 'leave' && requestMode === 'hours' && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha</label>
                  <input type="date" name="request_date" required className="w-full px-3 py-2 border rounded-md" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hora Inicio</label>
                  <input type="time" name="start_time" required className="w-full px-3 py-2 border rounded-md" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hora Fin</label>
                  <input type="time" name="end_time" required className="w-full px-3 py-2 border rounded-md" />
                </div>
              </div>
            )}

            {requestType === 'medical_visit' && (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Fecha de Visita</label>
                  <input type="date" name="visit_date" required className="w-full px-3 py-2 border rounded-md" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hora (Opcional)</label>
                  <input type="time" name="visit_time" className="w-full px-3 py-2 border rounded-md" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Motivo / Comentarios</label>
              <textarea name="reason" rows={3} className="w-full px-3 py-2 border rounded-md" required></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Adjuntar Justificante (Opcional)</label>
              <input type="file" name="attachment" className="w-full px-3 py-2 border rounded-md text-sm" />
            </div>

            <div className="flex justify-end space-x-4 pt-4 border-t">
              <button type="button" className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border rounded-md hover:bg-gray-50">
                {t('common.cancel')}
              </button>
              <button type="submit" name="action" value="draft" className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border rounded-md hover:bg-gray-50">
                {t('common.saveDraft')}
              </button>
              <button type="submit" name="action" value="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                {t('requests.sendRequest')}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}
