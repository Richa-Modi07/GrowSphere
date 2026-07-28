import React, { useState } from "react";
import { resultsWeDeliver } from "../constants";

const RoiCalculator = () => {
  const [budget, setBudget] = useState(50000);
  const [industryMultiplier, setIndustryMultiplier] = useState(3.8);
  const [selectedIndustry, setSelectedIndustry] = useState("Education");

  // Dynamic calculations
  const estimatedLeads = Math.round((budget / 120) * (industryMultiplier / 3));
  const estimatedRevenue = Math.round(budget * industryMultiplier);
  const costPerLead = Math.round(budget / (estimatedLeads || 1));

  return (
    <section id="results" className="relative w-full py-20 lg:py-32 bg-radial-gradient">
      <span className="hash-span" id="results" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/60 px-4 py-1.5 rounded-full border border-purple-500/30">
            Measurable Outcomes
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight">
            Results We Deliver & <span className="text-gradient-purple">ROI Calculator</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Every strategy is designed to achieve measurable, empirical business outcomes.
          </p>
        </div>

        {/* 6 Results Cards Grid (Slide 10) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
          {resultsWeDeliver.map((res) => (
            <div
              key={res.title}
              className="glass-card glass-card-hover p-5 rounded-2xl border border-slate-800 text-center flex flex-col items-center justify-between"
            >
              <div className="text-3xl mb-3 p-3 rounded-xl bg-purple-950/40 border border-purple-500/30">
                {res.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-1">{res.title}</h3>
              <p className="text-slate-400 text-[11px] leading-tight">{res.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive ROI Calculator Module */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-purple-500/30 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Interactive Calculator</span>
              <h3 className="text-2xl font-bold text-white mt-1">Estimate Your Growth ROI</h3>
              <p className="text-slate-400 text-xs mt-1">
                Select your monthly ad spend & industry to view estimated lead generation and return on investment.
              </p>
            </div>

            {/* Industry Selector */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                1. Select Industry Segment
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { name: "Education", mult: 4.2 },
                  { name: "Retail", mult: 3.5 },
                  { name: "Healthcare", mult: 4.0 },
                  { name: "E-Commerce", mult: 3.8 },
                ].map((ind) => (
                  <button
                    key={ind.name}
                    type="button"
                    onClick={() => {
                      setSelectedIndustry(ind.name);
                      setIndustryMultiplier(ind.mult);
                    }}
                    className={`py-2 px-3 rounded-lg text-xs font-bold transition ${
                      selectedIndustry === ind.name
                        ? "bg-purple-600 text-white shadow-md"
                        : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"
                    }`}
                  >
                    {ind.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  2. Monthly Marketing Budget
                </label>
                <span className="text-lg font-black text-gradient-purple">
                  ₹{budget.toLocaleString("en-IN")}
                </span>
              </div>
              <input
                type="range"
                min="20000"
                max="500000"
                step="10000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-semibold">
                <span>₹20,000</span>
                <span>₹2,50,000</span>
                <span>₹5,00,000+</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-200">
              ⚡ <strong>Optimization Guarantee:</strong> Every GrowSphere campaign includes real-time attribution tracking, lead scoring, and automated A/B audience testing.
            </div>
          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-2xl border border-cyan-500/30 bg-slate-950/80 space-y-6 text-center lg:text-left">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">
              Projected Performance Metrics ({selectedIndustry})
            </span>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Est. Monthly Leads</span>
                <span className="text-3xl font-black text-white mt-1 block">
                  ~{estimatedLeads.toLocaleString()}
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">Qualified Contacts</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Est. Revenue Impact</span>
                <span className="text-3xl font-black text-gradient-purple mt-1 block">
                  ₹{estimatedRevenue.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-purple-300 font-semibold mt-1 block">{industryMultiplier}x Return Projection</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Est. Cost Per Lead</span>
                <span className="text-2xl font-bold text-cyan-300 mt-1 block">
                  ₹{costPerLead}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold mt-1 block">Optimized Acquisition</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">AI Workflow Benefit</span>
                <span className="text-2xl font-bold text-emerald-400 mt-1 block">
                  +40% Ops Speed
                </span>
                <span className="text-[10px] text-slate-400 font-semibold mt-1 block">Automated Lead Routing</span>
              </div>
            </div>

            <a
              href="#contact"
              className="w-full block text-center py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 shadow-xl"
            >
              Claim This Strategy Blueprint →
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default RoiCalculator;
