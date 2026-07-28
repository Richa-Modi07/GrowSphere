import React from "react";
import { testimonials } from "../constants";

const Feedbacks = () => {
  return (
    <section className="relative w-full py-20 lg:py-28 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/60 px-4 py-1.5 rounded-full border border-cyan-500/30">
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 tracking-tight">
            What Founders <span className="text-gradient-cyan">Say About Us</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Real stories from business leaders scaling customer acquisition and revenue with GrowSphere.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover p-8 rounded-3xl border border-slate-800 flex flex-col justify-between relative group"
            >
              <div>
                {/* Metric Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 mb-6">
                  <span>🚀</span>
                  <span>{t.metrics}</span>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic mb-8">
                  "{t.testimonial}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-800/80">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-purple-500/40"
                />
                <div>
                  <h3 className="text-base font-bold text-white">{t.name}</h3>
                  <p className="text-xs text-purple-400 font-medium">
                    {t.designation}, {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Feedbacks;
