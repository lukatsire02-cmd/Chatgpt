"use client";

import { motion } from "framer-motion";
import SkeletonCanvas from "./SkeletonCanvas";

export default function VideoUpload({
  videoSrc,
  onUpload,
  onAnalyze,
  videoRef,
  analysisReady
}) {
  return (
    <div className="px-6 py-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-neon-blue">Shot Upload</p>
          <h2 className="text-xl font-semibold mt-2">Upload your shooting clip</h2>
        </div>
        <label className="cursor-pointer text-xs font-semibold text-neon-blue hover:text-neon-green">
          Replace
          <input
            type="file"
            accept="video/mp4"
            className="hidden"
            onChange={(event) => onUpload(event.target.files?.[0])}
          />
        </label>
      </div>
      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black">
        {videoSrc ? (
          <>
            <video
              ref={videoRef}
              src={videoSrc}
              className="w-full h-[320px] object-cover"
              controls
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
            />
            <SkeletonCanvas videoRef={videoRef} color="#35d6ff" />
          </>
        ) : (
          <label className="h-[320px] flex flex-col items-center justify-center gap-3 text-white/60 cursor-pointer">
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-neon-blue">
              <path
                fill="currentColor"
                d="M12 16a1 1 0 0 1-1-1V7.41L9.7 8.7a1 1 0 0 1-1.4-1.42l3-3a1 1 0 0 1 1.4 0l3 3a1 1 0 0 1-1.4 1.42L13 7.41V15a1 1 0 0 1-1 1Z"
              />
              <path
                fill="currentColor"
                d="M4 14a1 1 0 0 1 1-1h3a1 1 0 1 1 0 2H6v3a1 1 0 1 1-2 0v-4Zm12-1a1 1 0 1 1 0-2h3a1 1 0 0 1 1 1v4a1 1 0 1 1-2 0v-3h-2Z"
              />
            </svg>
            <span className="text-sm">Upload MP4 shooting video</span>
            <input
              type="file"
              accept="video/mp4"
              className="hidden"
              onChange={(event) => onUpload(event.target.files?.[0])}
            />
          </label>
        )}
      </div>
      <motion.button
        whileTap={{ scale: 0.96 }}
        onClick={onAnalyze}
        disabled={!analysisReady}
        className="button-glow bg-neon-green text-black font-semibold rounded-xl py-3 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Analyze Shot
      </motion.button>
    </div>
  );
}
