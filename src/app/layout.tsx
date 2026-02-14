import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { FloatingIsland } from "@/components/layout/FloatingIsland";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Waxon | AI Voice Agents & Business Automation",
  description: "Replace voicemail with human-like conversation. AI Voice Agents that handle objections, close deals, and scale to 10,000+ concurrent calls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${spaceGrotesk.variable} antialiased selection:bg-neon-green selection:text-obsidian`}>
        <FloatingIsland />
        <main className="relative z-10">{children}</main>
        <Footer />
        
        {/* Persistent tactical grid overlay */}
        <div className="fixed inset-0 tactical-grid pointer-events-none opacity-20 z-0" />
      </body>
    </html>
  );
}
