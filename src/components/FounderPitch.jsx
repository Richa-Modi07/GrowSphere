import React from "react";
import { motion } from "motion/react";
import { founderPitch } from "../constants";

const FounderPitch = () => {
  return (
    <section id="founder" className="relative w-full py-20 lg:py-32 bg-slate-950 border-y border-slate-900 overflow-hidden">
      <span className="hash-span" id="founder" />

      {/* Decorative Orbs */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/80 px-4 py-1.5 rounded-full border border-purple-500/30">
            The Founder's Desk
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight">
            The 3-Minute <span className="text-gradient-purple">Founder Pitch</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Why we built GrowSphere and where we are taking the future of SME growth.
          </p>
        </div>

        {/* Founder Story Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Founder Profile Badge */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-400 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500" />
              <div className="relative glass-card p-8 rounded-3xl text-center border border-slate-800 flex flex-col items-center max-w-sm">
                
                {/* Avatar Badge Icon */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-400 p-1 mb-4 shadow-xl">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-4xl">
                    👨‍💼
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white">{founderPitch.founderName}</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-purple-400 mt-1">
                  {founderPitch.founderTitle}
                </p>

                <div className="mt-6 pt-6 border-t border-slate-800/80 w-full text-left space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Focus: Predictable Customer Acquisition</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    <span>Market: SMEs, Education & Local Brands</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    <span>Vision: Operating System for Growth</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Story Cards */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Observation Card */}
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-purple-500/20">
              <span className="text-xs font-bold uppercase tracking-widest text-purple-400 block mb-2">
                01. The Core Observation
              </span>
              <p className="text-slate-200 text-base sm:text-lg font-semibold leading-relaxed">
                "{founderPitch.observation}"
              </p>
            </div>

            {/* Solution Card */}
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-cyan-500/20">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 block mb-2">
                02. The GrowSphere Solution
              </span>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {founderPitch.solution}
              </p>
            </div>

            {/* Current Traction & Vision Card */}
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-emerald-500/20">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 block mb-2">
                03. Present Impact & Strategic Vision
              </span>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                {founderPitch.currentFocus}
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {founderPitch.longTermVision}
              </p>
            </div>

          </div>

        </div>

        {/* 5-Year SME Growth Operating System Timeline Visualizer */}
        <div className="mt-20 glass-card p-8 rounded-3xl border border-slate-800">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Strategic Horizon</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">5-Year Growth Ecosystem Roadmap</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
              <span className="text-xs font-black uppercase text-purple-400">Phase 1 (Year 1-2)</span>
              <h4 className="text-lg font-bold text-white mt-1 mb-2">Performance & Creative Engine</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Scaling ROI-focused marketing, high-converting creative stack, and localized brand growth for SMEs.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
              <span className="text-xs font-black uppercase text-cyan-400">Phase 2 (Year 3-4)</span>
              <h4 className="text-lg font-bold text-white mt-1 mb-2">AI Workflow Infrastructure</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Integrating AI automation, instant lead qualification, automated copywriting, and predictive ad spend analytics.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-purple-950/40 border border-purple-500/40">
              <span className="text-xs font-black uppercase text-emerald-400">Phase 3 (Year 5)</span>
              <h4 className="text-lg font-bold text-white mt-1 mb-2">India's Premier Growth OS</h4>
              <p className="text-slate-300 text-xs leading-relaxed">
                Complete unified platform where any business can launch campaigns, analyze ROAS, and automate operations from a single dashboard.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default FounderPitch;
