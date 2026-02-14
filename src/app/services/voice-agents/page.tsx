"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Phone, Zap, Users, TrendingUp, Clock, Globe } from "lucide-react";

export default function VoiceAgentsPage() {
  const features = [
    { icon: Clock, title: "24/7 Availability", desc: "Never miss a call with round-the-clock AI coverage" },
    { icon: Zap, title: "Zero Latency", desc: "Instant response processing for natural conversations" },
    { icon: Users, title: "10,000+ Concurrent Lines", desc: "Scale from 1 to 10,000+ simultaneous calls" },
    { icon: TrendingUp, title: "Handle Objections", desc: "AI trained to overcome sales objections" },
    { icon: Globe, title: "Global Coverage", desc: "Multi-language support across time zones" },
    { icon: Phone, title: "Close Deals", desc: "Autonomous deal closing capabilities" },
  ];

  return (
    <div className="min-h-screen pt-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-neon-purple font-black text-xs uppercase tracking-[0.3em] mb-4"
          >
            AI Voice Agents
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none"
          >
            REPLACE VOICEMAIL <br/>
            <span className="text-neon-green">WITH CONVERSATION</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Our AI Voice Agents eliminate robot-speak and deliver human-like conversations that handle objections, close deals, and scale to 10,000+ concurrent calls.
          </motion.p>
          <Button>Book a Demo</Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 tactical-border group hover:border-neon-green/30 transition-colors"
            >
              <feature.icon className="w-8 h-8 text-neon-green mb-6" />
              <h3 className="text-xl font-black uppercase tracking-tight mb-3">{feature.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Performance Metrics */}
        <div className="glass-card p-16 tactical-border mb-32">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-12 text-center">Performance Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-6xl font-black text-neon-green mb-4">4.2x</div>
              <div className="text-white/40 uppercase text-xs tracking-widest">ROI Increase</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-black text-neon-purple mb-4">24/7</div>
              <div className="text-white/40 uppercase text-xs tracking-widest">Global Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-6xl font-black text-neon-green mb-4">10K+</div>
              <div className="text-white/40 uppercase text-xs tracking-widest">Concurrent Calls</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
