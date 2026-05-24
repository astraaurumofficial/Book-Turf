import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Background } from "@/components/Background";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "BookYourTurf | Premium Sports Venues",
  description: "Book football turfs, pickleball courts, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-transparent text-white flex flex-col relative`}
      >
        {/* Global Video Background */}
        <Background />

        <Navbar />
        <div className="flex-1 relative z-10">
          {children}
        </div>
        <Footer />
        <Toaster theme="dark" richColors position="top-center" />
      </body>
    </html>
  );
}
