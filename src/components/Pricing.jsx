import React from "react";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
// import {
//   Camera,
//   Drone,
//   PenTool,
//   Palette,
//   Globe,
//   Store,
//   Infinity,
//   BadgeDollarSign,
// } from "lucide-react";

const pricingPlans = [
  {
    name: "Starter Growth",
    subtitle: "Perfect for small businesses & local brands.",
    price: "₹10,000",
    highlight: false,
    includes: [
      "8 Social Media Posts",
      "4 Reels",
      "Caption Writing",
      "Hashtag Research",
      "Monthly Content Calendar",
      "Basic Graphic Designing",
      "Basic Video Editing",
      "Monthly Performance Report",
      "WhatsApp Support",
    ],
    cta: "Get Started",
  },
  // {
  //   name: "Growth Plus",
  //   subtitle: "For businesses looking for consistent growth.",
  //   price: "₹15,000",
  //   highlight: false,
  //   includesHighlight: "Everything in Starter Growth + ",
  //   includes: [
  //     "12 Social Media Posts",
  //     "8 Reels",
  //     "Advanced Video Editing",
  //     "Professional Thumbnail Designs",
  //     "Google Business Profile Management",
  //     "Story Designs (10/month)",
  //     "Competitor Analysis",
  //     "Monthly Strategy Meeting",
  //   ],
  //   cta: "Get Started",
  // },
  {
    name: "Business Growth",
    subtitle: "Ideal for brands serious about scaling.",
    price: "₹20,000",
    highlight: true,
    // includesHighlight: "Everything in Growth Plus + ",
    includes: [
      "16 Social Media Posts",
      "12 Reels",
      "Professional Product Photography (1 Shoot)",
      "Social Media Management",
      "Meta Ads Campaign Setup",
      "Lead Form Creation",
      "Audience Research",
      "Weekly Performance Report",
      "Priority Support",
    ],
    cta: "Get Started",
  },
  // {
  //   name: "Premium Scale",
  //   subtitle: "For established businesses.",
  //   price: "₹25,000",
  //   highlight: false,
  //   includesHighlight: "Everything in Business Growth + ",
  //   includes: [
  //     "unlimited Stories",
  //     "16+ Premium Reels",
  //     "Advanced Motion Graphics",
  //     "Youtube Thumbnail Design",
  //     "Landing Page Consultation",
  //     "Monthly Marketing Strategy",
  //     "AI Content Automation",
  //     "Google Business SEO",
  //     "Dedicated Account Manager",
  //   ],
  //   cta: "Get Started",
  // },
  {
    name: "Elite Performance",
    subtitle: "Complete growth partner for your business.",
    price: "₹30,000",
    highlight: false,
    // includesHighlight: "Everything in Premium Scale + ",
    includes: [
      "20+ Premium Reels",
      "20 Social Media Posts",
      "2 Professional Shoots/Month",
      "Meta Ads Management",
      "Google Ads Management",
      "AI Marketing Automation",
      "Brand Strategy",
      "Sales Funnel Planning",
      "Monthly business Consultation",
      "Performance Dashboard",
      "Highest Priority Support",
    ],
    cta: "Get Started",
  },
];

// const addons = [
//   {
//     icon: Camera,
//     title: "Professional Brand Shoot",
//     price: "₹3,000",
//     suffix: "/ Shoot",
//   },
//   {
//     icon: Drone,
//     title: "Drone Shoot",
//     price: "₹4,000",
//     suffix: "/ Shoot",
//   },
//   {
//     icon: PenTool,
//     title: "Logo Design",
//     price: "₹5,000",
//   },
//   {
//     icon: Palette,
//     title: "Brand Identity Kit",
//     price: "₹8,000",
//   },
//   {
//     icon: Globe,
//     title: "Website Design",
//     price: "₹15,000",
//     suffix: "Starting",
//   },
//   {
//     icon: Store,
//     title: "Google Business Setup",
//     price: "₹2,500",
//   },
//   {
//     icon: Infinity,
//     title: "Meta Ads Setup",
//     price: "₹3,000",
//   },
//   {
//     icon: BadgeDollarSign,
//     title: "Google Ads Setup",
//     price: "₹3,500",
//   },
// ];

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="relative w-full py-24 lg:py-36 bg-black border-t border-white/10 overflow-hidden"
    >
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

        {/* 5 Pricing Cards */}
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
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white mb-2 uppercase">
                  {plan.name}
                </h3>

                <span className="text-xs font-mono uppercase tracking-widest text-slate-400 block mb-6">
                  {plan.subtitle}
                </span>

                <div className="mb-4 pb-6 border-b border-white/10">
                  <span className="text-3xl font-black text-white font-heading">
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-400 font-mono ml-2">
                    / month
                  </span>
                </div>
                {plan.includesHighlight && (
                  <p className="mb-4">{plan.includesHighlight}</p>
                )}
                <ul className="space-y-4 list-none mb-8">
                  {plan.includes.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-xs sm:text-sm text-slate-300"
                    >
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

          {/* <motion.div
            key="Add-ons"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 5 * 0.1 }}
            viewport={{ once: true }}
            className="glass-luxury rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden transition-all duration-300 border border-white/10 hover:border-white/30"
          >
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white pb-4 uppercase border-b border-white/10">
              Add-ons
            </h3>

            <div className="mb-8 divide-y divide-white/10">
              {addons.map(({ icon: Icon, title, price, suffix }, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-4"
                >
                  <div className="flex flex-row items-center justify-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-2xl text-white">
                      <Icon />
                    </div>
                    <span className="text-base font-mono tracking-wide text-slate-400">
                      {title}
                    </span>
                  </div>

                  <div className="flex lg:flex-col flex-wrap items-center">
                    <span className="text-xl font-black text-white font-heading">
                      {price}
                    </span>
                    {suffix && (
                      <span className="text-xs text-slate-400 font-mono ml-2">
                        {suffix}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="w-full text-center py-4 rounded-full text-xs font-bold uppercase tracking-widest transition-all btn-outline-monochrome"
            >
              Customise
            </a>
          </motion.div>*/}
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
            <a
              href="#contact"
              className="text-white underline font-semibold hover:text-slate-200"
            >
              Let's build one together.
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
