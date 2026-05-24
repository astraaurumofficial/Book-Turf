import { createClient } from "@/utils/supabase/server"
import { redirect } from "next/navigation"

export default async function OwnerPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?message=Please sign in to access the owner portal')
  }

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()

  if (!profile?.dob || !profile?.phone_number) {
    redirect('/profile/setup')
  }

  // Redirect player if they ended up here
  if (profile?.role === 'player') {
    redirect('/dashboard')
  }

  const { data: turfs } = await supabase.from('turfs').select('*').eq('owner_id', user.id)

  return (
    <div className="container mx-auto px-4 py-12 min-h-[calc(100vh-4rem)]">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-emerald-400">Owner Dashboard</h1>
        <button className="bg-emerald-500 text-black font-bold px-6 py-2 rounded-full hover:bg-emerald-400 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          + Add New Turf
        </button>
      </div>
      
      <div className="bg-black/40 border border-white/10 rounded-3xl p-8 shadow-xl backdrop-blur-md">
        <h2 className="text-2xl font-semibold mb-2 text-white">Welcome, {profile?.full_name || 'Owner'}!</h2>
        <p className="text-zinc-300 mb-8">Manage your venues, view bookings, and track earnings.</p>
        
        <div className="mt-8">
           <h3 className="text-xl font-medium mb-4 text-emerald-300">My Venues</h3>
           {turfs && turfs.length > 0 ? (
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {turfs.map(turf => (
                 <div key={turf.id} className="p-4 border border-white/10 rounded-2xl bg-black/50">
                   <h4 className="font-bold text-white text-lg">{turf.name}</h4>
                   <p className="text-emerald-400 font-semibold mt-1">₹{turf.price}/hr</p>
                 </div>
               ))}
             </div>
           ) : (
             <div className="p-6 border border-white/10 rounded-2xl bg-black/50 text-zinc-400 text-center">
               <p>You haven't listed any turfs yet.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  )
}
