import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/ui/NavBar";
import { AuthProvider } from "@/context/AuthContext";
import { PlayerProvider } from "@/context/PlayerContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emotune // Emotion-Aware Music Player",
  description: "Dive into the soundscape with retro synthwave aesthetics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen text-white selection:bg-cyan-500/30 overflow-x-hidden`}
      >
        <div className="fixed inset-0 bg-gradient-to-b from-[#050510] via-[#0a0a1a] to-[#050510] pointer-events-none z-[-2]" />
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent pointer-events-none z-[-1]" />
        <AuthProvider>
          <PlayerProvider>
            <main className="relative z-0 min-h-screen">
              {children}
            </main>
            <NavBar />
          </PlayerProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
