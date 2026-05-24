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
          {/* Subtle grid background for non-home pages */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,#00000000_70%,#09090b_100%)] pointer-events-none"></div>
        </div>
      )}
    </>
  );
}
