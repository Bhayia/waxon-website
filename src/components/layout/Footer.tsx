"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-white/5 bg-obsidian/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Waxon</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              AI-powered voice agents and business automation. Replace voicemail with human-like conversation.
            </p>
          </div>
          
          {/* Navigation */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white/60 mb-4">Navigation</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-white/40 hover:text-neon-green transition-colors text-sm">Home</Link></li>
              <li><Link href="/automation" className="text-white/40 hover:text-neon-green transition-colors text-sm">Automation</Link></li>
              <li><Link href="/qualification" className="text-white/40 hover:text-neon-green transition-colors text-sm">Get Started</Link></li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white/60 mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-white/40 hover:text-neon-green transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-white/40 hover:text-neon-green transition-colors text-sm">Terms & Conditions</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white/60 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-white/40 text-sm">
                <Mail className="w-4 h-4 text-neon-green" />
                <a href="mailto:admin@waxon.in" className="hover:text-neon-green transition-colors">admin@waxon.in</a>
              </li>
              <li className="flex items-center gap-2 text-white/40 text-sm">
                <Phone className="w-4 h-4 text-neon-green" />
                <a href="tel:+918547475710" className="hover:text-neon-green transition-colors">+91 8547475710</a>
              </li>
              <li className="flex items-start gap-2 text-white/40 text-sm">
                <MapPin className="w-4 h-4 text-neon-green mt-0.5" />
                <span>Caltex Jn, Kannur, India</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">© 2026 WAXON. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/10">Industrial Obsidian v1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
