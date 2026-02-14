"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Workflow, Calendar, Users, TrendingUp, Zap, Database } from "lucide-react";

export default function AutomationPage() {
  const automationServices = [
    {
      icon: Workflow,
      title: "Workflow Automation",
      desc: "Real-time data sync and process optimization across your entire tech stack.",
    },
    {
      icon: TrendingUp,
      title: "Sales Pipeline Management",
      desc: "Automated follow-ups, lead nurturing, and deal progression tracking.",
    },
    {
      icon: Calendar,
      title: "Appointment Scheduling",
      desc: "Intelligent booking, automated reminders, and seamless rescheduling.",
    },
    {
      icon: Users,
      title: "Customer Support",
      desc: "Automated handling of recurring issues with smart escalation protocols.",
    },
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
            Intelligent Automation
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none"
          >
            AUTOMATE <br/>
            <span className="text-neon-green">EVERYTHING</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-xl max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            From workflow automation to sales pipeline management, we optimize every business process with intelligent automation.
          </motion.p>
          <Button>Explore Solutions</Button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {automationServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-10 tactical-border group hover:border-neon-green/30 transition-colors"
            >
              <service.icon className="w-12 h-12 text-neon-green mb-6" />
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{service.title}</h3>
              <p className="text-white/40 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="glass-card p-16 tactical-border text-center">
          <Zap className="w-16 h-16 text-neon-green mx-auto mb-6" />
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-6">
            Ready to Automate?
          </h2>
          <p className="text-white/40 text-lg max-w-2xl mx-auto mb-10">
            Let's discuss how Waxon can transform your business processes with intelligent automation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button>Schedule Consultation</Button>
            <Button variant="secondary">View Case Studies</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
