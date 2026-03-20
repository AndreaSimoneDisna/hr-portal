import { createClient } from '@/lib/supabase/server'

export async function sendNotification(
  userId: string,
  titleKey: string,
  messageKey: string,
  type: 'info' | 'alert' | 'success' | 'warning',
  relatedEntityType?: string,
  relatedEntityId?: string
) {
  const supabase = await createClient()

  const { error } = await supabase.from('notifications').insert([{
    user_id: userId,
    title: titleKey,
    message: messageKey,
    type,
    related_entity_type: relatedEntityType || null,
    related_entity_id: relatedEntityId || null
  }])

  if (error) {
    console.error('Failed to send notification', error)
  }
}
