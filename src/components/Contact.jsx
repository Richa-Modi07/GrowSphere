import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    contactNumber: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      console.log(data);
      setSubmitted(true);

      // Clear the form
      setForm({
        name: "",
        email: "",
        contactNumber: "",
        description: "",
      });
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 lg:py-36 bg-[#0E0E0E] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400 border border-white/10 px-4 py-1.5 rounded-full bg-black/40">
              Get Started
            </span>

            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight font-heading leading-[1.08]">
              Let's Build Your <br />
              <span className="text-slate-400">Growth Engine</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              Ready to scale your business with AI-powered marketing and
              performance-driven growth strategies? Book a free consultation
              with GrowwSphere today.
            </p>

            <div className="pt-8 border-t border-white/10 space-y-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>Response Time: Within 24 Hours</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-white/40" />
                <span>Direct Access to Senior Growth Strategists</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-6 glass-luxury p-8 sm:p-12 rounded-3xl border border-white/10"
          >
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-white text-black font-bold text-3xl flex items-center justify-center mx-auto mb-4">
                  ✓
                </div>
                <h3 className="text-2xl font-bold font-heading text-white">
                  Consultation Scheduled!
                </h3>
                <p className="text-slate-400 text-sm max-w-sm mx-auto">
                  Thank you for reaching out to GrowwSphere. Our team will
                  review your business requirements and contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline-monochrome px-6 py-2.5 rounded-full text-xs font-mono uppercase mt-4"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-300 block mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-white transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300 block mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="hello@company.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-white transition"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300 block mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.contactNumber}
                      onChange={(e) =>
                        setForm({ ...form, contactNumber: e.target.value })
                      }
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-white transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-300 block mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your growth goals, target audience, or current ad spend..."
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-white transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-monochrome py-4 rounded-xl text-xs font-bold uppercase tracking-widest"
                >
                  {loading ? "Scheduling..." : "Schedule Consultation"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
