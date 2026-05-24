export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6 text-emerald-400 drop-shadow-md">About BookYourTurf</h1>
      <p className="text-xl text-zinc-200 mb-8 leading-relaxed font-medium drop-shadow-md">
        BookYourTurf is the premier sports venue booking platform in Coimbatore. We connect sports enthusiasts with the best turfs, courts, and fields in the city.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="bg-black/40 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl hover:border-emerald-500/30 transition-all">
          <h2 className="text-2xl font-bold mb-4 text-white">For Players</h2>
          <p className="text-zinc-300">
            Find and book your favorite sports venues instantly. Real-time availability, secure payments, and a seamless booking experience.
          </p>
        </div>
        <div className="bg-black/40 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-xl hover:border-emerald-500/30 transition-all">
          <h2 className="text-2xl font-bold mb-4 text-white">For Owners</h2>
          <p className="text-zinc-300">
            Manage your venue effortlessly. Track bookings, analyze revenue, and reach thousands of players looking for a place to play.
          </p>
        </div>
      </div>
    </div>
  );
}
