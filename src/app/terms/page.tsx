import React from "react";

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-32 px-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-8">
          Terms & <span className="text-neon-green">Conditions</span>
        </h1>
        
        <div className="space-y-8 text-white/60 leading-relaxed">
          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Service Agreement</h2>
            <p>
              By using Waxon's AI Voice Agents and automation services, you agree to these terms and conditions. 
              Our services are provided on a subscription basis with customizable plans.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Usage Rights</h2>
            <p>
              Clients receive a non-exclusive license to use Waxon's AI systems for business purposes. 
              Reselling or redistributing our technology without authorization is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Service Level Agreement</h2>
            <p>
              Waxon guarantees 99.9% uptime for AI Voice Agents with 24/7 technical support. 
              Performance metrics and ROI calculations are based on historical client data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Liability</h2>
            <p>
              Waxon is not liable for business decisions made based on AI recommendations. 
              Our systems are tools to enhance human decision-making, not replace it entirely.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-white mb-4 tracking-tight">Contact</h2>
            <p>
              For questions about these terms, contact us at{" "}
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
