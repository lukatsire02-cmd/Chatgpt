"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function AnimatedValue({ value, label }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame;
    let start;
    const duration = 900;
    const animate = (time) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      setDisplay(Math.round(progress * value));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <div className="glass-panel rounded-xl p-4 text-center">
      <p className="text-2xl font-semibold text-neon-green">+{display}%</p>
      <p className="text-xs text-white/60 mt-1">{label}</p>
    </div>
  );
}

export default function ImprovementSummary({ metrics }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="flex flex-col gap-4"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-neon-blue">
          Projected Improvement (Simulation)
        </p>
        <h3 className="text-lg font-semibold mt-2">Your next-session outlook</h3>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <AnimatedValue value={metrics.consistency} label="Shooting consistency" />
        <AnimatedValue value={metrics.release} label="Release timing" />
        <AnimatedValue value={metrics.efficiency} label="Overall efficiency" />
      </div>
    </motion.div>
  );
}
