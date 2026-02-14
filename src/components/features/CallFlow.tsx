"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageSquare, CheckCircle, User, ArrowRight } from "lucide-react";

export const CallFlow = () => {
  const steps = [
    { icon: Phone, title: "Call Reception", desc: "AI answers instantly, 24/7" },
    { icon: MessageSquare, title: "Conversation", desc: "Human-like dialogue with NLP" },
    { icon: CheckCircle, title: "Qualification", desc: "Automated lead scoring" },
    { icon: User, title: "Human Handoff", desc: "Smart escalation when needed" },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <div className="text-neon-green font-black text-xs uppercase tracking-[0.3em] mb-4">How It Works</div>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">
          CALL <span className="text-neon-green">FLOW</span>
        </h2>
        <p className="text-white/40 text-lg">From reception to conversion in seconds</p>
      </div>

      <div className="relative">
        {/* Connection Lines */}
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green/30 to-transparent -translate-y-1/2" />
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-8 tactical-border group hover:border-neon-green/50 transition-all text-center"
            >
              <div className="w-16 h-16 rounded-full bg-neon-green/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-neon-green/20 transition-colors">
                <step.icon className="w-8 h-8 text-neon-green" />
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">
                Step {i + 1}
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight mb-3">{step.title}</h3>
              <p className="text-white/40 text-sm">{step.desc}</p>
              
              {i < steps.length - 1 && (
                <ArrowRight className="hidden md:block w-6 h-6 text-neon-green/30 absolute top-1/2 -right-3 -translate-y-1/2" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
