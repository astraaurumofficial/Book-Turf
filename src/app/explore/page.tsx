"use client";

import { useState, useEffect } from "react";
import type { TurfLocation } from "@/components/MapView";
import dynamic from "next/dynamic";
import Image from "next/image";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

const MapView = dynamic(() => import("@/components/MapView").then(mod => mod.MapView), {
  ssr: false,
  loading: () => <div className="w-full h-full min-h-[500px] rounded-xl border border-white/10 bg-black/40 flex items-center justify-center animate-pulse"><span className="text-emerald-500 font-medium">Loading Map...</span></div>
});
import { Map, List } from "lucide-react";
import Link from "next/link";

export default function ExplorePage() {
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [turfs, setTurfs] = useState<(TurfLocation & { image_url?: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    async function fetchTurfs() {
      const { data, error } = await supabase.from('turfs').select('*');
      if (data) {
        setTurfs(data);
      }
      setLoading(false);
    }
    fetchTurfs();
  }, []);

  const handleBookClick = async (turfId: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/login?message=Please sign in to book a turf');
      return;
    }
    router.push(`/turf/${turfId}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-emerald-400 mb-2 drop-shadow-md">Explore Venues</h1>
          <p className="text-zinc-200 text-lg font-medium drop-shadow-md">Find the perfect turf for your next game in Coimbatore.</p>
        </div>
        
        {/* Toggle Switch */}
        <div className="flex bg-black/50 p-1 rounded-full border border-white/10 backdrop-blur-md">
          <button 
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-colors ${viewMode === "list" ? "bg-emerald-500 text-black shadow-md" : "text-zinc-400 hover:text-white"}`}
          >
            <List size={18} /> List
          </button>
          <button 
            onClick={() => setViewMode("map")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-colors ${viewMode === "map" ? "bg-emerald-500 text-black shadow-md" : "text-zinc-400 hover:text-white"}`}
          >
            <Map size={18} /> Map
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar Filters */}
        <div className="col-span-1 border border-white/10 rounded-xl p-4 bg-black/40 backdrop-blur-md shadow-xl h-fit">
          <h2 className="text-xl font-semibold mb-4 text-white">Filters</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-zinc-300 mb-1 font-medium">Sport</label>
              <select className="w-full bg-black/50 border border-white/10 rounded-md p-2 text-white outline-none focus:border-emerald-500">
                <option>All Sports</option>
                <option>Football</option>
                <option>Pickleball</option>
                <option>Box Cricket</option>
              </select>
            </div>
            {/* More filters will go here */}
          </div>
        </div>

        {/* Results Area */}
        <div className="col-span-1 md:col-span-3">
          {viewMode === "list" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading ? (
                <div className="text-emerald-500 col-span-3 text-center py-12">Loading turfs from database...</div>
              ) : turfs.length === 0 ? (
                <div className="text-zinc-500 col-span-3 text-center py-12">No turfs available yet. Check back soon!</div>
              ) : (
                turfs.map((turf, index) => (
                  <div key={turf.id} className="border border-white/10 rounded-xl overflow-hidden bg-black/40 backdrop-blur-md hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-all flex flex-col">
                    <div className="h-48 bg-black/50 w-full relative border-b border-white/5">
                      <Image src={turf.image_url || (index % 2 === 0 ? "/turf1.png" : "/turf2.png")} alt={turf.name} fill className="object-cover" priority={index < 4} />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-bold text-lg mb-1 text-white">{turf.name}</h3>
                      <p className="text-sm text-zinc-300 mb-4 flex-1">Coimbatore</p>
                      <div className="flex justify-between items-center mt-auto">
                        <span className="text-emerald-400 font-bold">₹{turf.price}/hr</span>
                        <button onClick={() => handleBookClick(turf.id)} className="bg-emerald-500 text-black px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-emerald-400 transition-colors shadow-sm hover:shadow-[0_0_10px_rgba(16,185,129,0.4)]">
                          Book
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="h-[600px] w-full animate-in fade-in zoom-in-95 duration-300">
              <MapView turfs={turfs} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
