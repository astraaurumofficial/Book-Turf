'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function login(formData: FormData) {
  const supabase = await createClient()
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message || 'Could not authenticate user' }
  }

  const { data: { user } } = await supabase.auth.getUser()
  let redirectUrl = '/dashboard'

  if (user) {
    const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    
    if (!profile?.dob || !profile?.phone_number) {
      redirectUrl = '/profile/setup'
    } else if (profile?.role === 'owner') {
      redirectUrl = '/owner'
    }
  }

  revalidatePath('/', 'layout')
  return { success: true, redirectUrl }
}

export async function signup(formData: FormData) {
  const supabase = await createClient()
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string
  const role = formData.get('role') as string || 'player'
  const dob = formData.get('dob') as string

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/callback`,
      data: {
        full_name: fullName,
        role: role,
        dob: dob,
      }
    }
  })

  if (error) {
    return { error: error.message || 'Could not create user' }
  }

  return { success: true, message: 'Check email to continue sign in process' }
}

export async function loginWithOTP(email: string) {
  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: true,
    },
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true, message: 'OTP sent! Please check your email.' }
}

export async function verifyOTP(email: string, token: string) {
  const supabase = await createClient()
  const { error } = await supabase.auth.verifyOtp({
    email,
    token,
    type: 'email'
  })

  if (error) {
    return { error: error.message || 'Invalid or expired OTP' }
  }

  const { data: { user } } = await supabase.auth.getUser()
  let redirectUrl = '/dashboard'

  if (user) {
    const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
    
    if (!profile?.dob || !profile?.phone_number) {
      redirectUrl = '/profile/setup'
    } else if (profile?.role === 'owner') {
      redirectUrl = '/owner'
    }
  }

  revalidatePath('/', 'layout')
  return { success: true, redirectUrl }
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
}
