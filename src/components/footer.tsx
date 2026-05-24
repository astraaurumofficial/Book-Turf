import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black py-6 md:py-0">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:h-24 md:flex-row">
        <p className="text-center text-sm leading-loose text-zinc-400 md:text-left">
          &copy; {new Date().getFullYear()} BookYourTurf. A product of Astraaurum Tech Solutions Pvt Ltd.
        </p>
        <div className="flex gap-4 text-sm text-zinc-400">
          <Link href="/about" className="hover:text-emerald-400 transition-colors">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-emerald-400 transition-colors">
            Contact
          </Link>
          <Link href="/terms" className="hover:text-emerald-400 transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
