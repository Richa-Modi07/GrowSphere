import React from "react";
import { motion } from "framer-motion";
import HeroScene from "../three/HeroScene";

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen pt-32 pb-20 lg:pt-40 lg:pb-32 flex items-center bg-black bg-grid-monochrome overflow-hidden">
      
      {/* Background 3D Scene */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-auto">
        <HeroScene />
      </div>

      {/* Hero Text Overlay Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pointer-events-none">
        
        <div className="lg:col-span-8 flex flex-col justify-center text-left pointer-events-auto">
          
          {/* AI Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-mono font-semibold uppercase tracking-widest text-white/80 bg-white/5 border
             border-white/10 w-fit mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            AI-Driven Growth Engine
          </motion.div>

          {/* Huge Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight font-heading max-w-4xl"
          >
            Scale Faster with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
              AI-Powered Growth Systems
            </span>
          </motion.h1>

          {/* Sub Heading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl font-normal leading-relaxed"
          >
            GrowwSphere helps businesses acquire customers, build powerful brands, automate marketing workflows, and scale revenue using performance marketing, AI, and data-driven growth strategies.
          </motion.p>

          {/* Primary & Secondary Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="btn-monochrome px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="btn-outline-monochrome px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest"
            >
              Explore Services
            </a>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-14 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 max-w-xl"
          >
            <div>
              <p className="text-3xl sm:text-4xl font-black font-heading text-white">50+</p>
              <p className="text-[11px] font-mono text-slate-400 mt-1 uppercase tracking-wider">Campaigns Delivered</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-black font-heading text-white">10X</p>
              <p className="text-[11px] font-mono text-slate-400 mt-1 uppercase tracking-wider">Average Growth Potential</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-black font-heading text-white">95%</p>
              <p className="text-[11px] font-mono text-slate-400 mt-1 uppercase tracking-wider">Client Satisfaction</p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
