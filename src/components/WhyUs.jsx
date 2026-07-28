import React from "react";
import { whyGrowSphere } from "../constants";

const WhyUs = () => {
  return (
    <section id="why-us" className="relative w-full py-20 lg:py-32 bg-radial-gradient">
      <span className="hash-span" id="why-us" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/60 px-4 py-1.5 rounded-full border border-purple-500/30">
            Our Differentiators
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight">
            Why <span className="text-gradient-purple">GrowSphere</span>?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            We operate as your internal growth team—combining strategic speed, empirical data, and technical excellence.
          </p>
        </div>

        {/* 5 Core Pillars Grid (Slide 7) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {whyGrowSphere.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-purple-950/50 border border-purple-500/30 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition duration-300">
                  {pillar.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">Pillar 0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-card border border-purple-500/30 text-slate-300 text-sm font-semibold">
            <span className="text-emerald-400 text-base">✓</span>
            <span>Every strategy is designed to achieve <strong>measurable business outcomes</strong>.</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyUs;
