"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";

export function Background() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      {isHome ? (
        <div className="fixed top-0 left-0 min-w-full min-h-full -z-20 overflow-hidden bg-black">
          {/* Ken Burns Effect Image Background for a guaranteed clean loop */}
          <div className="absolute inset-0 w-full h-full animate-[kenburns_20s_ease-in-out_infinite_alternate]">
            <Image 
              src="/turf2.png" 
              alt="Turf Background" 
              fill 
              className="object-cover opacity-70"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/70 to-black/50 pointer-events-none"></div>
        </div>
      ) : (
        <div className="fixed top-0 left-0 min-w-full min-h-full -z-20 bg-zinc-950">
          {/* Simple, neat abstract background for other pages */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-zinc-950 to-black"></div>
          <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
        </div>
      )}
    </>
  );
}
