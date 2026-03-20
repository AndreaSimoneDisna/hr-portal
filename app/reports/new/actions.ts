'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import crypto from 'crypto'

export async function submitReport(formData: FormData) {
  const supabase = await createClient()

  const isAnonymous = formData.get('is_anonymous') === 'true'
  
  // Generate random 8-character tracking code
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let trackingCode = ''
  for (let i = 0; i < 8; i++) trackingCode += chars.charAt(Math.floor(Math.random() * chars.length))

  // Generate a random PIN for tracking (usually we show this to the user)
  const pin = Math.floor(1000 + Math.random() * 9000).toString()
  
  // Hash PIN before storing
  const salt = crypto.randomBytes(16).toString('hex')
  const pinHash = crypto.pbkdf2Sync(pin, salt, 1000, 64, 'sha512').toString('hex')
  const finalHash = `${salt}:${pinHash}`

  // Ensure these tables allow INSERT to anon roles through RLS policy created earlier
  const { data: genericReport, error: reportError } = await supabase
    .from('reports')
    .insert([{
      tracking_code: trackingCode,
      tracking_pin_hash: finalHash,
      is_anonymous: isAnonymous,
      category: formData.get('category'),
      description: formData.get('description'),
      incident_date: formData.get('incident_date') || null,
      involved_people: formData.get('involved_people'),
    }])
    .select('id')
    .single()
    
  const report = genericReport as any

  if (reportError || !report) {
    console.error('Error creating report:', reportError)
    throw new Error('Could not submit report safely.')
  }

  // If identified, save profile securely linked to report
  if (!isAnonymous) {
    await supabase.from('reporter_profiles').insert([{
      report_id: report.id,
      full_name: formData.get('full_name'),
      email: formData.get('email'),
    }])
  }

  // In a real app we'd show the PIN dynamically, but redirecting to a success page with query params is fine for now
  redirect(`/reports/success?code=${trackingCode}&pin=${pin}`)
}
