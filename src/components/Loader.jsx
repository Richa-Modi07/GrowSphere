import React from "react";
import { Html, useProgress } from "@react-three/drei";

const Loader = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-6 bg-black/90 backdrop-blur-md rounded-2xl border border-white/10 text-white font-mono text-xs shadow-2xl">
        <div className="w-12 h-12 rounded-full border-2 border-white/20 border-t-white animate-spin mb-4" />
        <span className="font-heading font-bold text-sm tracking-wider uppercase">GrowSphere 3D</span>
        <span className="text-slate-400 mt-1">{progress.toFixed(0)}% LOADED</span>
      </div>
    </Html>
  );
};

export default Loader;
