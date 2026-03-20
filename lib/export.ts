import { Database } from '@/types/database.types'

type LeaveRequest = Database['public']['Tables']['leave_requests']['Row']
type Employee = Database['public']['Tables']['employees']['Row']

/**
 * Creates a CSV formatted specifically for manual Odoo import.
 * The application has ZERO direct connection to the ERP.
 */
export function generateOdooExportCSV(data: any[]) {
  // Define Odoo headers (example default format for hr.leave)
  const headers = [
    'Employee / Employee Code',
    'Employee Name',
    'Leave Type',
    'Description',
    'Start Date',
    'End Date',
    'State'
  ]

  const rows = data.map(req => {
    return [
      req.employees.employee_code || '',
      req.employees.full_name || '',
      req.request_type || '', // Would map to Odoo Leave Type
      req.reason || '',
      req.start_date || req.request_date || '',
      req.end_date || req.request_date || '',
      'validate' // Assuming we only export approved ones
    ]
  })

  // Escape CSV function
  const escapeCsv = (str: string) => `"${String(str).replace(/"/g, '""')}"`

  const csvContent = [
    headers.map(escapeCsv).join(','),
    ...rows.map(row => row.map(escapeCsv).join(','))
  ].join('\n')

  return csvContent
}

export function downloadCSV(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
