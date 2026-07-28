import React from "react";

const Logo = ({ className = "w-10 h-10", textClassName = "text-xl font-bold" }) => {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative flex items-center justify-center">
        {/* Glowing Background ring */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-cyan-500 to-emerald-400 rounded-full blur-md opacity-70 group-hover:opacity-100 transition duration-300" />
        
        {/* SVG Ribbon G Logo */}
        <svg
          viewBox="0 0 100 100"
          className={`${className} relative z-10 drop-shadow-md`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="48" fill="#090d16" stroke="url(#borderGrad)" strokeWidth="2.5" />
          <defs>
            <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="50%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <linearGradient id="gGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#c084fc" />
              <stop offset="80%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>

          {/* Styled Spiral G */}
          <path
            d="M 68 35 
               C 62 25, 45 22, 35 30 
               C 22 40, 22 60, 34 70 
               C 45 78, 65 76, 70 65 
               C 73 58, 70 50, 52 50 
               L 52 58 
               L 64 58"
            fill="none"
            stroke="url(#gGrad)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Inner Accent Ring */}
          <circle cx="50" cy="50" r="34" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span className={`font-black tracking-tight text-white ${textClassName} group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-purple-200 group-hover:to-cyan-300 transition duration-300`}>
          GrowSphere
        </span>
        <span className="text-[10px] tracking-widest uppercase font-semibold text-purple-400/90 -mt-1">
          Growth Engine
        </span>
      </div>
    </div>
  );
};

export default Logo;
