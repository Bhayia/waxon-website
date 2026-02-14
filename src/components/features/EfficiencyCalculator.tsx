"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Clock, DollarSign, Zap } from "lucide-react";

export const EfficiencyCalculator = () => {
  const [hours, setHours] = useState(10);
  const [rate, setRate] = useState(50);
  
  const weeklyWaste = hours * rate;
  const annualWaste = weeklyWaste * 52;
  const waxonSavings = annualWaste * 0.85; // 85% efficiency gain

  return (
    <div className="glass-card p-8 tactical-border w-full max-w-2xl mx-auto overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Zap className="w-48 h-48 text-neon-green" />
      </div>
      
      <div className="relative z-10">
        <h3 className="text-2xl font-black uppercase tracking-tight mb-8 flex items-center gap-3">
          <Terminal className="w-6 h-6 text-neon-green" />
          Efficiency Audit v1.0
        </h3>
        
        <div className="space-y-8 mb-10">
          <div>
            <div className="flex justify-between mb-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Manual Hours / Week</label>
              <span className="text-neon-green font-mono">{hours}h</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="100" 
              value={hours} 
              onChange={(e) => setHours(parseInt(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-neon-green"
            />
          </div>
          
          <div>
            <div className="flex justify-between mb-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Hourly Resource Cost ($)</label>
              <span className="text-neon-green font-mono">${rate}/h</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="500" 
              step="10"
              value={rate} 
              onChange={(e) => setRate(parseInt(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-neon-green"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="p-6 bg-white/5 rounded-lg border border-white/5">
             <div className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Annual Latency Cost</div>
             <div className="text-3xl font-black font-mono text-white/20">${annualWaste.toLocaleString()}</div>
          </div>
          <div className="p-6 bg-neon-green/5 rounded-lg border border-neon-green/20">
             <div className="text-[10px] font-black uppercase tracking-widest text-neon-green mb-2">Waxon Savings (Est.)</div>
             <div className="text-3xl font-black font-mono text-neon-green">${waxonSavings.toLocaleString()}</div>
          </div>
        </div>
        
        <Button variant="tactical" className="w-full">
          Download Full Efficiency Report
        </Button>
      </div>
    </div>
  );
};

import { Terminal } from "lucide-react";
