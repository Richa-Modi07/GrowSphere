import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="relative w-full py-24 lg:py-36 bg-[#0E0E0E] border-t border-white/10 overflow-hidden">
      
      {/* Background Subtle Monochrome Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-white/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400 border border-white/10 px-4 py-1.5 rounded-full bg-black/40">
            About GrowwSphere
          </span>
        </motion.div>

        {/* Large Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-heading max-w-4xl leading-[1.1]"
        >
          We Don't Just Market Businesses. <br />
          <span className="text-slate-400">We Build Growth Engines.</span>
        </motion.h2>

        {/* Content & Vision Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-start">
          
          {/* Left Column: Body Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed font-normal"
          >
            <p>
              GrowwSphere exists to solve one of the biggest challenges businesses face—predictable customer acquisition.
            </p>
            <p>
              Instead of operating like a traditional marketing agency, GrowwSphere combines performance marketing, branding, creative production, AI-powered automation, and analytics into one integrated growth ecosystem.
            </p>
            <p>
              Our mission is to help businesses generate measurable ROI, automate repetitive marketing operations, and scale sustainably through intelligent systems.
            </p>

            <blockquote className="p-6 rounded-2xl bg-black/60 border-l-2 border-white text-white font-medium italic text-lg sm:text-xl my-6">
              "We believe Great businesses don't fail because of poor products—they fail because they lack predictable growth systems."
            </blockquote>

            <p>
              Today GrowwSphere helps education companies, startups, local businesses, and SMEs build scalable customer acquisition engines powered by creativity, technology, and AI.
            </p>
          </motion.div>

          {/* Right Column: Vision Block Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="lg:col-span-5 glass-luxury p-8 sm:p-10 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            {/* Subtle glow border hover effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />

            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block mb-3">
              Strategic Vision
            </span>

            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white mb-4">
              Our Vision
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              To become India's leading AI-powered growth platform where businesses can launch campaigns, automate operations, analyze performance, and generate predictable revenue from one intelligent ecosystem.
            </p>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>EST. 2026</span>
              <span>AI GROWTH OS</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
