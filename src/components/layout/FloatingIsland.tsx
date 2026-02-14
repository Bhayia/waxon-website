"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Cpu, ShieldCheck, Zap, MessageSquare, Terminal } from "lucide-react";

const NAV_ITEMS = [
  { name: "AI Voice", icon: MessageSquare, href: "/services/voice-agents" },
  { name: "Chatbots", icon: Zap, href: "/services/chatbots" },
  { name: "Automation", icon: Cpu, href: "/automation" },
  { name: "Contact", icon: Terminal, href: "#contact" },
];

export const FloatingIsland = () => {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-card flex items-center gap-1 p-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
      >
        <Link href="/" className="flex items-center gap-2 px-4 py-2 hover:bg-white/5 rounded-full transition-colors group">
          <ShieldCheck className="w-5 h-5 text-neon-green group-hover:scale-110 transition-transform" />
          <span className="font-bold tracking-tighter uppercase text-sm">Waxon</span>
        </Link>
        
        <div className="h-4 w-px bg-white/10 mx-1" />
        
        <div className="flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-all group"
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{item.name}</span>
            </Link>
          ))}
        </div>
        
        <div className="h-4 w-px bg-white/10 mx-1" />
        
        <Link 
          href="/qualification"
          className="px-5 py-2 bg-neon-green text-obsidian rounded-full text-xs font-black uppercase tracking-widest hover:brightness-125 transition-all active:scale-95"
        >
          Book Demo
        </Link>
      </motion.nav>
    </div>
  );
};
