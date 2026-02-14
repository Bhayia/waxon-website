"use client";

import React from "react";
import { QualificationFlow } from "@/components/features/QualificationFlow";
import { motion } from "framer-motion";

export default function QualificationPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-neon-purple font-black text-xs uppercase tracking-[0.3em] mb-4"
        >
           Deployment Protocol
        </motion.div>
        <motion.h1 
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="text-4xl md:text-6xl font-black tracking-tighter mb-6"
        >
           INITIALIZE <span className="text-neon-green">QUALIFICATION</span>
        </motion.h1>
        <motion.p 
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="text-white/40 text-lg max-w-2xl mx-auto"
        >
           Our algorithms need a baseline for your ecosystem. Complete the tactical audit below to unlock architectural recommendations.
        </motion.p>
      </div>
      
      <QualificationFlow />
    </div>
  );
}
