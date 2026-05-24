import Link from "next/link";
import { User, Menu } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-black/50 backdrop-blur supports-[backdrop-filter]:bg-black/20">
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block text-emerald-400">
              TurfBook
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link href="/explore" className="transition-colors hover:text-emerald-400 text-zinc-300">
              Explore Venues
            </Link>
            <Link href="/about" className="transition-colors hover:text-emerald-400 text-zinc-300">
              About
            </Link>
            <Link href="/contact" className="transition-colors hover:text-emerald-400 text-zinc-300">
              Contact
            </Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between md:justify-end">
          <div className="w-full md:w-auto md:flex-none">
            {/* Mobile menu toggle would go here */}
            <span className="md:hidden font-bold text-emerald-400">TurfBook</span>
          </div>
          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link href="/login" className="transition-colors hover:text-emerald-400 text-zinc-300">
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-emerald-500 text-black px-4 py-2 rounded-full hover:bg-emerald-400 transition-colors"
            >
              Sign up
            </Link>
          </nav>
        </div>
      </div>
    </nav>
  );
}
