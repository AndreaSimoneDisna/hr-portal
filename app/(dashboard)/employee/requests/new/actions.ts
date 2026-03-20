'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function submitRequest(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('Not authenticated')
  }

  // Get Employee ID for auth user
  const employeeData = await supabase
    .from('employees')
    .select('id')
    .eq('auth_user_id', user.id)
    .single()
    .then(res => res.data as any)

  if (!employeeData) {
    throw new Error('Employee profile not found')
  }

  const requestType = formData.get('request_type') as string
  const action = formData.get('action') as string // 'draft' or 'submit'
  
  const initialStatus = action === 'draft' ? 'draft' : 
    (requestType === 'medical_visit' ? 'notified' : 'pending_supervisor')

  const insertData: any = {
    employee_id: employeeData.id,
    request_type: requestType,
    status: initialStatus,
    reason: formData.get('reason'),
  }

  if (requestType === 'leave') {
    const requestMode = formData.get('request_mode') as string
    insertData.request_mode = requestMode
    if (requestMode === 'days') {
      insertData.start_date = formData.get('start_date')
      insertData.end_date = formData.get('end_date')
    } else {
      insertData.request_date = formData.get('request_date')
      insertData.start_time = formData.get('start_time')
      insertData.end_time = formData.get('end_time')
    }
  } else if (requestType === 'medical_visit') {
    insertData.visit_date = formData.get('visit_date')
    insertData.visit_time = formData.get('visit_time') || null
  }

  const { error } = await supabase.from('leave_requests').insert([insertData])

  if (error) {
    console.error('Error inserting request:', error)
    throw new Error('Could not create request')
  }

  // Handle file uploads here if feature fully fleshed out
  // const file = formData.get('attachment') as File
  // if (file && file.size > 0) { ...upload to storage... }

  redirect('/dashboard/employee')
}
