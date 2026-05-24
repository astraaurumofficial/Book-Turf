import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)] items-center justify-center text-white font-sans py-20">
      <main className="flex flex-col items-center justify-center gap-8 px-8 py-16 text-center bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl max-w-4xl mx-4">
        <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-semibold mb-2">
          Now launching in your city
        </div>
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-emerald-300 to-emerald-600 drop-shadow-sm">
          TurfBook
        </h1>
        <h2 className="text-3xl md:text-5xl font-black text-white mt-4 tracking-wide uppercase drop-shadow-lg animate-pulse">
          Book Your Turf Right Now
        </h2>
        <p className="max-w-2xl text-xl md:text-2xl text-zinc-200 font-medium mt-4">
          The ultimate premium sports venue booking platform. Discover top-rated pitches, book instantly, and play!
        </p>
        <div className="flex flex-col sm:flex-row gap-6 mt-8 w-full sm:w-auto px-4">
          <Link href="/explore" className="rounded-full bg-emerald-500 px-10 py-4 text-lg font-bold text-zinc-950 transition-all hover:scale-105 hover:bg-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)] w-full sm:w-auto text-center">
            Explore Venues
          </Link>
          <Link href="/owner" className="rounded-full border border-zinc-600 bg-black/40 backdrop-blur-sm px-10 py-4 text-lg font-bold transition-all hover:scale-105 hover:bg-zinc-800 hover:border-zinc-500 text-zinc-100 w-full sm:w-auto text-center">
            Turf Owners
          </Link>
        </div>
      </main>
    </div>
  );
}
