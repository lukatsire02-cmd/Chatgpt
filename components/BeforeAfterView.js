"use client";

import { motion } from "framer-motion";
import SkeletonCanvas from "./SkeletonCanvas";

const Tag = ({ children }) => (
  <span className="text-[10px] uppercase tracking-[0.3em] px-3 py-1 rounded-full border border-white/20 text-white/70">
    {children}
  </span>
);

export default function BeforeAfterView({ videoSrc, beforeVideoRef, afterVideoRef }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-neon-green">Before vs After</p>
          <h3 className="text-lg font-semibold mt-2">Visual alignment check</h3>
        </div>
        <span className="text-[10px] text-white/50">Before/After visualization is a simulated projection.</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="relative">
            <video
              ref={beforeVideoRef}
              src={videoSrc}
              className="w-full h-[240px] object-cover"
              controls
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
            />
            <SkeletonCanvas videoRef={beforeVideoRef} color="#ff6b4a" variant="before" />
          </div>
          <div className="p-4 flex flex-col gap-2">
            <p className="text-sm font-semibold text-white">Before</p>
            <div className="flex flex-wrap gap-2">
              <Tag>Elbow flare</Tag>
              <Tag>Late release</Tag>
              <Tag>Inconsistent balance</Tag>
            </div>
          </div>
        </div>
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="relative">
            <video
              ref={afterVideoRef}
              src={videoSrc}
              className="w-full h-[240px] object-cover"
              controls
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
            />
            <SkeletonCanvas videoRef={afterVideoRef} color="#43ff95" variant="after" />
          </div>
          <div className="p-4 flex flex-col gap-2">
            <p className="text-sm font-semibold text-white">After (Simulated)</p>
            <div className="flex flex-wrap gap-2">
              <Tag>Improved elbow alignment</Tag>
              <Tag>Earlier release</Tag>
              <Tag>Balanced base</Tag>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
