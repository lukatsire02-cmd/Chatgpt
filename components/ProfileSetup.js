"use client";

import { motion } from "framer-motion";

export default function ProfileSetup({ onSubmit, initialProfile }) {
  return (
    <div className="px-6 py-8 flex flex-col gap-6">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-neon-blue">Player Profile</p>
        <h2 className="text-2xl font-semibold mt-2">Set up your training profile</h2>
        <p className="text-sm text-white/60 mt-2">
          Personalize SmartCoach AI to simulate tailored feedback for your shooting mechanics.
        </p>
      </div>
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const name = form.get("name");
          const level = form.get("level");
          onSubmit({ name, level });
        }}
      >
        <label className="flex flex-col gap-2 text-sm">
          Player Name
          <input
            name="name"
            required
            defaultValue={initialProfile?.name || ""}
            placeholder="Jordan Lee"
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-neon-blue"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm">
          Skill Level
          <select
            name="level"
            required
            defaultValue={initialProfile?.level || "Intermediate"}
            className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-neon-blue"
          >
            <option className="text-black">Beginner</option>
            <option className="text-black">Intermediate</option>
            <option className="text-black">Advanced</option>
          </select>
        </label>
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="button-glow mt-4 bg-neon-green text-black font-semibold rounded-xl py-3"
          type="submit"
        >
          Start Training
        </motion.button>
      </form>
    </div>
  );
}
