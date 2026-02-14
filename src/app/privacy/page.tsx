import React from "react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-8">
          Privacy <span className="text-neon-green">Policy</span>
        </h1>
        
        <div className="space-y-8 text-white/60 leading-relaxed">
          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Information Collection</h2>
            <p>
              Waxon collects information necessary to provide AI Voice Agent and automation services. This includes contact details, 
              business information, and usage data to optimize our AI systems.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Data Usage</h2>
            <p>
              We use collected data to improve our AI models, provide customer support, and deliver personalized automation solutions. 
              Your data is never sold to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Security</h2>
            <p>
              Waxon implements industry-standard security measures to protect your data. All communications are encrypted, 
              and access is restricted to authorized personnel only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Contact</h2>
            <p>
              For privacy-related inquiries, contact us at{" "}
              <a href="mailto:admin@waxon.in" className="text-neon-green hover:underline">
                admin@waxon.in
              </a>
            </p>
          </section>

          <div className="pt-8 border-t border-white/5 text-white/40 text-sm">
            Last updated: February 2026
          </div>
        </div>
      </div>
    </div>
  );
}
