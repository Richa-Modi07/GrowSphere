import React from "react";
import { processSteps, approachPhases } from "../constants";

const Experience = () => {
  return (
    <section id="process" className="relative w-full py-20 lg:py-32 bg-radial-gradient">
      <span className="hash-span" id="process" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/60 px-4 py-1.5 rounded-full border border-purple-500/30">
            How We Deliver Results
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight">
            Our 5-Step <span className="text-gradient-purple">Growth Process</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            A battle-tested methodology designed to transform audience attention into predictable revenue.
          </p>
        </div>

        {/* 3-Phase Approach Highlight (Slide 9: Understand -> Create -> Grow) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {approachPhases.map((phase, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-slate-800 flex items-center gap-4 hover:border-purple-500/40 transition"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center font-black text-purple-300 text-lg">
                0{idx + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-wider">{phase.phase}</h3>
                <p className="text-slate-400 text-xs mt-0.5">{phase.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 5-Step Process Timeline Steps (Slide 5) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {processSteps.map((step, idx) => (
            <div
              key={step.number}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between relative group"
            >
              {/* Step Badge */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  {step.number}
                </span>
                <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800">
                  {step.icon}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 block mb-1">
                  {step.subtitle}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Deliverable:</span>
                <span className="text-xs font-semibold text-purple-300">
                  {step.deliverable}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
