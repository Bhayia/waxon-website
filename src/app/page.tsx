"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ChevronDown, Zap, Cpu } from "lucide-react";
import { EfficiencyCalculator } from "@/components/features/EfficiencyCalculator";
import { CallFlow } from "@/components/features/CallFlow";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="relative min-h-screen flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        {/* Video Background Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20 filter grayscale contrast-125"
          >
            <source src="/video/hero section video .mp4" type="video/mp4" />
          </video>
          {/* Subtle tactical scanline or gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-transparent to-obsidian" />
        </div>

        <motion.div
          style={{ opacity, scale }}
          className="max-w-5xl z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 px-3 py-1 bg-neon-green/10 border border-neon-green/20 rounded-full"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neon-green">24/7 AI Voice Agents • Zero Latency</span>
          </motion.div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none mb-8"
          >
            REPLACE VOICEMAIL <br/>
            WITH HUMAN-LIKE <br/>
            <span className="text-neon-green">CONVERSATION.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium"
          >
            AI Voice Agents that handle objections, close deals, and scale to 10,000+ concurrent calls. No robot-speak. Just results.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button className="w-full sm:w-auto px-12 group">
              Book a Demo <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="secondary" className="w-full sm:w-auto">
              See ROI Calculator
            </Button>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Feature Bento Grid (Simplified Preview) */}
      <section className="w-full max-w-7xl px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-[600px]">
          <div className="md:col-span-2 glass-card p-10 flex flex-col justify-end relative overflow-hidden group">
             {/* Large Background Icon */}
             <div className="absolute inset-0 flex items-center justify-center opacity-5 group-hover:opacity-10 transition-opacity">
                <Zap className="w-full h-full text-neon-purple scale-150" />
             </div>
             {/* Gradient Overlay */}
             <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-transparent" />
             
             <div className="relative z-10">
               <div className="text-neon-purple font-black text-xs uppercase mb-2 tracking-widest">01 - AI Voice Agents</div>
               <h3 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">10,000+ CONCURRENT CALLS</h3>
               <p className="text-white/40 max-w-md">24/7 availability. Zero latency. Handle objections and close deals at scale with human-like conversation.</p>
             </div>
          </div>
          <div className="glass-card p-10 flex flex-col justify-end relative overflow-hidden group">
             {/* Large Background Icon */}
             <div className="absolute inset-0 flex items-center justify-center opacity-5 group-hover:opacity-10 transition-opacity">
                <Cpu className="w-full h-full text-neon-green scale-125" />
             </div>
             {/* Gradient Overlay */}
             <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 via-transparent to-transparent" />
             
             <div className="relative z-10">
               <div className="text-neon-green font-black text-xs uppercase mb-2 tracking-widest">02 - AI Chatbots</div>
               <h3 className="text-4xl font-black mb-4 tracking-tighter">MULTI-CHANNEL AUTOMATION</h3>
               <p className="text-white/40">WhatsApp, SMS, Email, Web. NLP-powered conversations with smart escalation to human agents.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full max-w-7xl px-6 py-32">
        <div className="text-center mb-16">
          <div className="text-neon-purple font-black text-xs uppercase tracking-[0.3em] mb-4">Client Success</div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter">TRUSTED BY <span className="text-neon-green">INNOVATORS</span></h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card p-10 tactical-border">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-neon-green/10 flex items-center justify-center">
                <span className="text-neon-green font-black text-xl">T</span>
              </div>
              <div>
                <h3 className="font-black text-lg">TechVentures</h3>
                <p className="text-white/40 text-sm">Bangalore</p>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed">
              "Waxon's AI Voice Agents transformed our sales process. We're now handling 5x more calls with better conversion rates. The ROI was immediate."
            </p>
          </div>
          
          <div className="glass-card p-10 tactical-border">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-neon-purple/10 flex items-center justify-center">
                <span className="text-neon-purple font-black text-xl">I</span>
              </div>
              <div>
                <h3 className="font-black text-lg">InnovateCorp</h3>
                <p className="text-white/40 text-sm">Delhi</p>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed">
              "The multi-channel chatbot automation has been a game-changer. Our customer support is now 24/7 with zero downtime. Exceptional service from Waxon."
            </p>
          </div>
        </div>
      </section>

      {/* Efficiency Calculator Section */}
      <section className="w-full max-w-7xl px-6 py-32 border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="text-neon-green font-black text-xs uppercase mb-4 tracking-[0.3em]">Proven Results</div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">4.2X ROI <br/> INCREASE.</h2>
            <p className="text-white/40 text-lg mb-8 leading-relaxed font-medium">
              Our clients see an average 4.2x return on investment with 24/7 global coverage and the ability to scale from 1 to 10,000+ simultaneous calls.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                 {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full border-2 border-obsidian bg-tactical-gray" />)}
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-white/20">Trusted by TechVentures & InnovateCorp</div>
            </div>
          </div>
          <EfficiencyCalculator />
        </div>
      </section>

      {/* Call Flow Section */}
      <section className="w-full px-6 py-32 border-t border-white/5">
        <CallFlow />
      </section>
    </div>
  );
}
