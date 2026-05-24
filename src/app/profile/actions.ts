'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  
  if (authError || !user) {
    return { error: 'Not authenticated' }
  }

  const full_name = formData.get('full_name') as string
  const phone_number = formData.get('phone_number') as string
  const dob = formData.get('dob') as string
  const role = formData.get('role') as string

  const { error, data } = await supabase
    .from('profiles')
    .upsert({
      id: user.id,
      full_name,
      phone_number,
      dob,
      role
    })
    .select()

  if (error) {
    return { error: error.message || 'Could not update profile' }
  }

  let redirectUrl = '/dashboard'
  if (role === 'owner') {
    redirectUrl = '/owner'
  }

  revalidatePath('/', 'layout')
  return { success: true, redirectUrl }
}
