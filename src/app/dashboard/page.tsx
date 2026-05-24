import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"
import Link from "next/link"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?message=Please sign in to access your dashboard')
  }

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()

  if (!profile?.dob || !profile?.phone_number) {
    redirect('/profile/setup')
  }

  // Redirect owner if they ended up here
  if (profile?.role === 'owner') {
    redirect('/owner')
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-[calc(100vh-4rem)]">
      <h1 className="text-4xl font-bold text-emerald-400 mb-8">Player Dashboard</h1>
      <div className="bg-black/40 border border-white/10 rounded-3xl p-8 shadow-xl backdrop-blur-md max-w-4xl">
        <h2 className="text-2xl font-semibold mb-4 text-white">Welcome back, {profile?.full_name || 'Player'}!</h2>
        <p className="text-zinc-300 mb-8">Here you can view your upcoming games and booked turfs.</p>
        
        <div className="mt-8">
           <h3 className="text-xl font-medium mb-4 text-emerald-300">My Bookings</h3>
           <div className="p-6 border border-white/10 rounded-2xl bg-black/50 text-zinc-400 text-center">
             <p className="mb-4">You have no upcoming bookings.</p>
             <Link href="/explore" className="bg-emerald-500 text-black font-bold px-6 py-2 rounded-full hover:bg-emerald-400 transition-colors inline-block shadow-lg">
               Explore Venues
             </Link>
           </div>
        </div>
      </div>
    </div>
  )
}
