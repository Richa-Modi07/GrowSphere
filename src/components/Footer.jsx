import React from "react";
import { FiLinkedin, FiInstagram, FiFacebook } from "react-icons/fi";

const Footer = () => {
  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Industries", href: "#industries" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="w-full bg-black border-t border-white/10 pt-20 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          
          {/* Logo & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg border border-white/20 flex items-center justify-center bg-white/5">
                <span className="font-heading font-black text-white text-sm">G</span>
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                GrowSphere
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm font-normal">
              Building AI-powered growth systems for modern businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-widest block mb-4">
              Quick Links
            </span>
            <ul className="space-y-2 list-none">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition font-medium">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information & Socials */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-xs font-mono font-bold text-white uppercase tracking-widest block mb-2">
              Contact Information
            </span>

            <p className="text-slate-300">
              Email:{" "}
              <a href="mailto:hello@growsphere.in" className="text-white hover:underline">
                hello@growsphere.in
              </a>
            </p>
            <p className="text-slate-300">
              Phone:{" "}
              <a href="tel:+918824003835" className="text-white hover:underline">
                +91 88240 03835
              </a>
            </p>

            <div className="pt-2">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block mb-3">
                Social
              </span>
              <div className="flex items-center gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                  aria-label="LinkedIn"
                >
                  <FiLinkedin />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                  aria-label="Instagram"
                >
                  <FiInstagram />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition"
                  aria-label="Facebook"
                >
                  <FiFacebook />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
          <p>© 2026 GrowSphere. All rights reserved.</p>
          <p className="flex items-center gap-4">
            <a href="#about" className="hover:text-slate-300 transition">Privacy</a>
            <span>•</span>
            <a href="#about" className="hover:text-slate-300 transition">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
