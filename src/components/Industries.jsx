import React from "react";
import { motion } from "framer-motion";
import {
  FiBook,
  FiActivity,
  FiHome,
  FiCompass,
  FiMapPin,
  FiTrendingUp,
  FiShoppingCart,
  FiBriefcase,
} from "react-icons/fi";

const industriesData = [
  { name: "Education", icon: FiBook, tag: "Student Acquisition" },
  { name: "Healthcare", icon: FiActivity, tag: "Patient Inflow" },
  { name: "Real Estate", icon: FiHome, tag: "Buyer Funnels" },
  { name: "Restaurants", icon: FiCompass, tag: "Foot Traffic" },
  { name: "Local Businesses", icon: FiMapPin, tag: "Store Growth" },
  { name: "Startups", icon: FiTrendingUp, tag: "Rapid GTM Traction" },
  { name: "E-Commerce", icon: FiShoppingCart, tag: "ROAS Scaling" },
  { name: "Professional Services", icon: FiBriefcase, tag: "B2B Deals" },
];

const Industries = () => {
  return (
    <section id="industries" className="relative w-full py-24 lg:py-36 bg-[#0E0E0E] border-t border-white/10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400 border border-white/10 px-4 py-1.5 rounded-full bg-black/40">
            Target Segments
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading max-w-2xl mb-16"
        >
          Industries We Serve
        </motion.h2>

        {/* 8 Industry Animated Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industriesData.map((ind, index) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="glass-luxury glass-luxury-hover p-6 rounded-3xl border border-white/10 flex flex-col justify-between group relative overflow-hidden pb-8"
              >
                {/* Glow ring */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:bg-white/10 transition pointer-events-none" />

                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-2xl text-white mb-6 group-hover:scale-110 group-hover:border-white transition duration-300">
                    <Icon />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white mb-2">
                    {ind.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    {ind.tag}
                  </p>
                </div>

                {/* <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>SCALE NOW</span>
                  <span className="group-hover:text-white transition">→</span>
                </div> */}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Industries;
