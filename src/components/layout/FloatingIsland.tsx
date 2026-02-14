"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Cpu, ShieldCheck, Zap, MessageSquare, Terminal, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { name: "AI Voice", icon: MessageSquare, href: "/services/voice-agents" },
  { name: "Chatbots", icon: Zap, href: "/services/chatbots" },
  { name: "Automation", icon: Cpu, href: "/automation" },
  { name: "Contact", icon: Terminal, href: "#contact" },
];

export const FloatingIsland = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
      <motion.nav
        layout
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1, borderRadius: isOpen ? 20 : 9999 }}
        className="glass-card flex flex-col items-center p-1 bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        <div className="flex items-center gap-1 w-full">
          <Link href="/" className="flex items-center gap-2 px-4 py-2 hover:bg-white/5 rounded-full transition-colors group">
            <ShieldCheck className="w-5 h-5 text-neon-green group-hover:scale-110 transition-transform" />
            <span className="font-bold tracking-tighter uppercase text-sm">Waxon</span>
          </Link>
          
          <div className="hidden md:block h-4 w-px bg-white/10 mx-1" />
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-all group"
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
          
          <div className="hidden md:block h-4 w-px bg-white/10 mx-1" />
          
          <Link 
            href="/qualification"
            className="hidden md:block px-5 py-2 bg-neon-green text-obsidian rounded-full text-xs font-black uppercase tracking-widest hover:brightness-125 transition-all active:scale-95"
          >
            Book Demo
          </Link>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden ml-auto p-2 text-white/60 hover:text-white"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="w-full md:hidden flex flex-col gap-2 p-2 mt-2 border-t border-white/5"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-all"
              >
                <item.icon className="w-4 h-4 text-neon-green" />
                <span>{item.name}</span>
              </Link>
            ))}
            <Link 
              href="/qualification"
              onClick={() => setIsOpen(false)}
              className="mt-2 text-center w-full px-5 py-3 bg-neon-green text-obsidian rounded-lg text-sm font-black uppercase tracking-widest hover:brightness-125 transition-all"
            >
              Book Demo
            </Link>
          </motion.div>
        )}
      </motion.nav>
    </div>
  );
};
