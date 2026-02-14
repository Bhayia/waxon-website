"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { MessageSquare, Smartphone, Mail, Globe, Brain, ArrowUpRight } from "lucide-react";

export default function ChatbotsPage() {
  const channels = [
    { icon: MessageSquare, name: "WhatsApp", desc: "Official Business API integration" },
    { icon: Smartphone, name: "SMS", desc: "Direct text messaging automation" },
    { icon: Mail, name: "Email", desc: "Intelligent email responses" },
    { icon: Globe, name: "Web Chat", desc: "Website embedded chatbots" },
  ];

  const capabilities = [
    "Natural Language Processing (NLP)",
    "Context-aware conversations",
    "Automated lead qualification",
    "Smart escalation to human agents",
    "Multi-language support",
    "24/7 automated responses",
  ];

  return (
    <div className="min-h-screen pt-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-neon-green font-black text-xs uppercase tracking-[0.3em] mb-4"
          >
            AI-Powered Chatbots
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none"
          >
            MULTI-CHANNEL <br/>
            <span className="text-neon-green">AUTOMATION</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Deploy intelligent chatbots across WhatsApp, SMS, Email, and Web. NLP-powered conversations with context awareness and smart escalation.
          </motion.p>
          <Button>Get Started</Button>
        </div>

        {/* Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {channels.map((channel, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 tactical-border group hover:border-neon-green/30 transition-all cursor-pointer"
            >
              <channel.icon className="w-10 h-10 text-neon-green mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-black uppercase tracking-tight mb-2">{channel.name}</h3>
              <p className="text-white/40 text-xs">{channel.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8">
              INTELLIGENT <br/>
              <span className="text-neon-green">CAPABILITIES</span>
            </h2>
            <p className="text-white/40 text-lg leading-relaxed mb-8">
              Our chatbots use advanced NLP to understand context, qualify leads automatically, and escalate to human agents when needed.
            </p>
            <Button variant="tactical">View Integration Docs</Button>
          </div>
          <div className="space-y-4">
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 glass-card tactical-border group hover:border-neon-green/30 transition-colors"
              >
                <ArrowUpRight className="w-5 h-5 text-neon-green" />
                <span className="text-sm font-medium">{cap}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
