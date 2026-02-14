"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, Cpu, Code2, Rocket, ArrowRight } from "lucide-react";

const STEPS = [
  {
    title: "Objective Identification",
    question: "What is your primary automation target?",
    options: ["Customer Support", "Sales Pipeline", "Internal Operations", "Technical Debt"],
    icon: ShieldCheck
  },
  {
    title: "Infrastructure Scaling",
    question: "Current monthly interaction volume?",
    options: ["< 1,000", "1,000 - 10,000", "10,000 - 100,000", "Enterprise Scale"],
    icon: Cpu
  },
  {
    title: "Stack Compatibility",
    question: "Primary integration environment?",
    options: ["SaaS Sprawl", "Legacy Backend", "Modern Cloud (AWS/GCP)", "Hybrid Infra"],
    icon: Code2
  }
];

export const QualificationFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [complete, setComplete] = useState(false);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setComplete(true);
    }
  };

  if (complete) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-12 tactical-border text-center max-w-xl mx-auto"
      >
        <Rocket className="w-16 h-16 text-neon-green mx-auto mb-6" />
        <h3 className="text-3xl font-black uppercase mb-4 tracking-tighter">Analysis Complete</h3>
        <p className="text-white/40 mb-8 font-medium">Your architectural profile matches Waxon Tier-1 Autonomy protocols. Our engineers are ready for deployment.</p>
        <Button className="w-full">Secure Briefing Slot</Button>
      </motion.div>
    );
  }

  const step = STEPS[currentStep];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-12">
        {STEPS.map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-3 flex-1">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500 ${i <= currentStep ? 'bg-neon-green text-obsidian' : 'bg-white/5 text-white/20'}`}>
              {i + 1}
            </div>
            <span className={`text-[8px] font-black uppercase tracking-widest transition-colors ${i <= currentStep ? 'text-neon-green' : 'text-white/10'}`}>{i === currentStep ? _.title : ''}</span>
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          className="glass-card p-10 tactical-border"
        >
          <div className="flex items-center gap-4 mb-6">
            <step.icon className="w-6 h-6 text-neon-green" />
            <h4 className="text-sm font-black uppercase tracking-widest text-white/40">Step 0{currentStep + 1}</h4>
          </div>
          
          <h3 className="text-3xl font-black mb-10 tracking-tight">{step.question}</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
            {step.options.map((opt) => (
              <button
                key={opt}
                onClick={handleNext}
                className="p-4 rounded-lg bg-white/5 border border-white/5 text-left text-sm hover:border-neon-green/30 hover:bg-neon-green/5 transition-all group relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-green scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                {opt}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.25em]">Waxon Protocol v.Qual-2024</span>
            <button onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))} className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">
              Previous Stage
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
