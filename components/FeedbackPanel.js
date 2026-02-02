"use client";

import { motion } from "framer-motion";

export default function FeedbackPanel({ feedback }) {
  return (
    <motion.div
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="glass-panel rounded-2xl p-5 flex flex-col gap-4"
    >
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-neon-green">AI Feedback</p>
        <h3 className="text-lg font-semibold mt-2">Coaching cues</h3>
      </div>
      <div className="flex flex-col gap-3">
        {feedback.map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 * index }}
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
