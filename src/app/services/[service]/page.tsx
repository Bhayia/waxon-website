"use client";

import React from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Terminal, Shield, Zap, Activity, Cpu } from "lucide-react";

const SERVICE_DATA: Record<string, any> = {
  "n8n": {
    title: "n8n ENGINEERING",
    subtitle: "The Nervous System",
    description: "Deep integration logic that syncs disparate tools into a unified flow. We build high-resiliency automation clusters that never sleep.",
    icon: Cpu,
    highlights: ["Custom node development", "Sub-process orchestration", "Error-handling protocols"]
  },
  "whatsapp": {
    title: "WHATSAPP MARKETING",
    subtitle: "The Green Pipeline",
    description: "Elite AI automation for WhatsApp. Auto-replies, integrated payments, and massive bulk campaign capabilities with 100% qualification rate.",
    icon: Zap,
    highlights: ["Official API Integration", "Automated Checkout", "Broadcast Architecture"]
  }
};

export default function ServicePage() {
  const params = useParams();
  const service = params.service as string;
  const data = SERVICE_DATA[service] || SERVICE_DATA["n8n"];

  return (
    <div className="min-h-screen pt-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="text-neon-green font-black text-xs uppercase mb-4 tracking-[0.3em]">Module // {service.toUpperCase()}</div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none">
              {data.title.split(' ')[0]} <br/> <span className="text-white/20">{data.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-white/40 text-xl font-medium mb-10 max-w-xl leading-relaxed">
              {data.description}
            </p>
            <Button>Initialize Module</Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-2 aspect-square max-w-md ml-auto relative"
          >
             <div className="absolute inset-0 bg-neon-green/10 blur-3xl rounded-full" />
             <div className="relative z-10 w-full h-full flex items-center justify-center tactical-border rounded-lg bg-obsidian">
                <data.icon className="w-32 h-32 text-neon-green" />
             </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          {data.highlights.map((h: string, i: number) => (
            <div key={i} className="glass-card p-8 tactical-border group hover:border-neon-green/30 transition-colors">
               <Activity className="w-6 h-6 text-neon-green mb-6" />
               <h3 className="text-lg font-black uppercase tracking-tight mb-2">{h}</h3>
               <p className="text-white/20 text-xs">Tier-1 Protocol Implementation.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
