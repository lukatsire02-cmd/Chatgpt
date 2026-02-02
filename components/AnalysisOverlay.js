"use client";

import { motion } from "framer-motion";

export default function AnalysisOverlay({ progress }) {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/80 backdrop-blur">
      <div className="w-4/5 max-w-sm flex flex-col items-center gap-6">
        <p className="text-sm uppercase tracking-[0.3em] text-neon-blue">AI Scan</p>
        <h2 className="text-xl font-semibold">Analyzing shooting mechanics…</h2>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-neon-blue"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut", duration: 0.3 }}
          />
        </div>
        <p className="text-xs text-white/60">Running neural capture & motion alignment</p>
      </div>
    </div>
  );
}
