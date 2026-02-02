"use client";

import { motion } from "framer-motion";

export default function Header({ profile, onEditProfile, voiceEnabled, onToggleVoice }) {
  return (
    <header className="flex items-center justify-between px-5 py-4 border-b border-white/10">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-white/50">SmartCoach AI</p>
        <h1 className="text-lg font-semibold text-white">Your AI Basketball Shooting Coach</h1>
        {profile && (
          <p className="text-xs text-white/60 mt-1">
            {profile.name} · {profile.level}
          </p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onToggleVoice}
          className="glass-panel rounded-full px-3 py-2 text-xs font-semibold flex items-center gap-2"
        >
          <span className={`h-2 w-2 rounded-full ${voiceEnabled ? "bg-neon-green" : "bg-white/30"}`} />
          Voice
        </motion.button>
        {profile && (
          <button
            onClick={onEditProfile}
            className="glass-panel rounded-full p-2 hover:shadow-glow transition"
            aria-label="Edit profile"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-white">
              <path
                fill="currentColor"
                d="M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Zm0-5.5l1.26 2.56a7.73 7.73 0 0 1 2.54 1.04l2.76-.5l1.5 2.6l-2.02 1.98c.2.8.3 1.64.3 2.52c0 .88-.1 1.72-.3 2.52l2.02 1.98l-1.5 2.6l-2.76-.5c-.78.46-1.62.82-2.54 1.04L12 21l-1.26-2.56a7.73 7.73 0 0 1-2.54-1.04l-2.76.5l-1.5-2.6l2.02-1.98A8.9 8.9 0 0 1 5.66 12c0-.88.1-1.72.3-2.52L3.94 7.5l1.5-2.6l2.76.5c.78-.46 1.62-.82 2.54-1.04L12 3Z"
              />
            </svg>
          </button>
        )}
      </div>
    </header>
  );
}
