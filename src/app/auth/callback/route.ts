import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  
  // The 'next' parameter is used for deep linking (e.g. redirecting back to a specific turf page after login)
  // If not provided, we default to the dashboard.
  const next = searchParams.get('next') ?? '/dashboard'

  if (code) {
    const supabase = await createClient()
    
    // Exchange the auth code for a session token
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      // Retrieve the user to check their role for smart routing
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        
        // Check for missing mandatory onboarding fields (Booking.com logic)
        if (!profile?.dob || !profile?.phone_number) {
          return NextResponse.redirect(`${origin}/profile/setup`)
        }

        // If they are an owner, force route to owner dashboard
        if (profile?.role === 'owner') {
          return NextResponse.redirect(`${origin}/owner`)
        }
      }
      
      // Otherwise route them to their intended destination (default: /dashboard)
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // If there was no code or the exchange failed, redirect to login with an error
  return NextResponse.redirect(`${origin}/login?error=Authentication failed. Please try again.`)
}
