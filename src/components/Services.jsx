import React from "react";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiAward,
  FiCpu,
  FiVideo,
  FiBarChart2,
  FiLayout,
} from "react-icons/fi";

const servicesData = [
  {
    title: "Performance Marketing",
    icon: FiTrendingUp,
    bullets: [
      "Meta Ads",
      "Google Ads",
      "Lead Generation",
      "Conversion Optimization",
      "ROI Tracking",
    ],
  },
  {
    title: "Branding",
    icon: FiAward,
    bullets: [
      "Brand Identity",
      "Logo Strategy",
      "Positioning",
      "Creative Direction",
      "Brand Messaging",
    ],
  },
  {
    title: "AI Automation",
    icon: FiCpu,
    bullets: [
      "Marketing Automation",
      "CRM Integration",
      "Lead Qualification",
      "AI Workflows",
      "Customer Engagement",
    ],
  },
  {
    title: "Content & Creative",
    icon: FiVideo,
    bullets: [
      "Video Production",
      "Reels",
      "Ad Creatives",
      "Graphic Design",
      "Social Media Assets",
    ],
  },
  {
    title: "Analytics",
    icon: FiBarChart2,
    bullets: [
      "Growth Reports",
      "Campaign Insights",
      "Conversion Tracking",
      "Dashboard Setup",
      "Performance Optimization",
    ],
  },
  {
    title: "Website & Funnels",
    icon: FiLayout,
    bullets: [
      "Landing Pages",
      "Sales Funnels",
      "Website Development",
      "Conversion Optimization",
      "Lead Capture Systems",
    ],
  },
];

const Services = () => {
  return (
    <section id="services" className="relative w-full py-24 lg:py-36 bg-black border-t border-white/10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400 border border-white/10 px-4 py-1.5 rounded-full bg-white/5">
            Core Capabilities
          </span>
        </motion.div>

        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading max-w-2xl mb-16"
        >
          Our Growth Services
        </motion.h2>

        {/* Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-luxury glass-luxury-hover p-8 rounded-3xl border border-white/10 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Subtle Hover Glow Backdrop */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition duration-500 pointer-events-none" />

                <div>
                  {/* Animated Icon Box */}
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-2xl text-white mb-6 group-hover:scale-110 group-hover:border-white transition duration-300">
                    <Icon />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold font-heading text-white mb-6 group-hover:text-slate-200 transition">
                    {service.title}
                  </h3>

                  {/* Bullets List */}
                  <ul className="space-y-3 list-none">
                    {service.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40 group-hover:bg-white transition" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>0{index + 1}</span>
                  <span className="group-hover:text-white transition">EXPLORE →</span>
                </div> */}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;
