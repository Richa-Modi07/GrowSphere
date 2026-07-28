import React, { useState } from "react";
import { toolCategories } from "../constants";

const Tech = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);

  return (
    <section id="tools" className="relative w-full py-20 lg:py-32 bg-slate-950 border-t border-slate-900">
      <span className="hash-span" id="tools" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/60 px-4 py-1.5 rounded-full border border-cyan-500/30">
            Our Technology Stack
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight">
            Tools & <span className="text-gradient-cyan">AI Stack We Use</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Industry-leading marketing platforms, design suites, and generative AI tools driving our growth infrastructure.
          </p>
        </div>

        {/* Category Tabs Switcher (Slide 8) */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {toolCategories.map((cat, idx) => (
            <button
              key={cat.category}
              onClick={() => setSelectedCategory(idx)}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === idx
                  ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-900/30"
                  : "glass-card text-slate-300 hover:text-white hover:border-slate-700"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.category}</span>
            </button>
          ))}
        </div>

        {/* Active Category Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {toolCategories[selectedCategory].tools.map((tool) => (
            <div
              key={tool.name}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition duration-300 shadow-inner">
                ⚡
              </div>

              <div>
                <h3 className="text-base font-bold text-white mb-1">{tool.name}</h3>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded-md border border-purple-500/20 inline-block">
                  {tool.badge}
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 w-full text-center">
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-widest">
                  Verified Ecosystem
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* All Stack Overview Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {toolCategories.map((cat) => (
            <div key={cat.category} className="glass-card p-6 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{cat.icon}</span>
                <h4 className="text-lg font-bold text-white">{cat.category}</h4>
              </div>
              <ul className="space-y-2 list-none text-xs text-slate-300">
                {cat.tools.map((t) => (
                  <li key={t.name} className="flex justify-between items-center py-1 border-b border-slate-800/60">
                    <span>{t.name}</span>
                    <span className="text-[10px] text-cyan-400 font-semibold">{t.badge}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Tech;
