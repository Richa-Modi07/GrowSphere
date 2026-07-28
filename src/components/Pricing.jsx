import React from "react";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";

const pricingPlans = [
  {
    name: "Starter Growth",
    subtitle: "Perfect for small businesses",
    price: "Custom",
    highlight: false,
    includes: [
      "Social Media Management",
      "Basic Meta Ads",
      "Monthly Reporting",
      "Email Support",
    ],
    cta: "Get Started",
  },
  {
    name: "Growth Pro",
    subtitle: "Most Popular",
    price: "Scalable",
    highlight: true,
    includes: [
      "Performance Marketing",
      "Google + Meta Ads",
      "AI Automation",
      "Creative Design",
      "Weekly Reporting",
      "Landing Page Optimization",
    ],
    cta: "Scale My Business",
  },
  {
    name: "Enterprise Growth",
    subtitle: "Custom solution",
    price: "Bespoke",
    highlight: false,
    includes: [
      "Complete Growth Strategy",
      "Advanced AI Automation",
      "Branding",
      "Performance Marketing",
      "Dedicated Growth Manager",
      "Analytics Dashboard",
      "Priority Support",
    ],
    cta: "Contact Sales",
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="relative w-full py-24 lg:py-36 bg-black border-t border-white/10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-6 text-center"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400 border border-white/10 px-4 py-1.5 rounded-full bg-white/5">
            Transparent Scaling Models
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading text-center max-w-2xl mx-auto mb-16"
        >
          Growth Infrastructure Pricing
        </motion.h2>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`glass-luxury rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                plan.highlight
                  ? "border-2 border-white glow-white-strong bg-white/5"
                  : "border border-white/10 hover:border-white/30"
              }`}
            >
              {/* Highlight Badge */}
              {plan.highlight && (
                <div className="absolute top-0 right-0 bg-white text-black text-[10px] font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl">
                  Most Popular
                </div>
              )}

              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-slate-400 block mb-2">
                  {plan.subtitle}
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white mb-6">
                  {plan.name}
                </h3>

                <div className="mb-8 pb-6 border-b border-white/10">
                  <span className="text-3xl font-black text-white font-heading">
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-400 font-mono ml-2">/ month</span>
                </div>

                <ul className="space-y-4 list-none mb-8">
                  {plan.includes.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                      <span className="w-5 h-5 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white text-xs">
                        <FiCheck />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`w-full text-center py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  plan.highlight
                    ? "btn-monochrome shadow-xl"
                    : "btn-outline-monochrome"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Text Below Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-slate-400 text-sm sm:text-base font-normal">
            Need a custom growth strategy?{" "}
            <a href="#contact" className="text-white underline font-semibold hover:text-slate-200">
              Let's build one together.
            </a>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Pricing;
