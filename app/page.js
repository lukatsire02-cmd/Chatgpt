"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import ProfileSetup from "../components/ProfileSetup";
import VideoUpload from "../components/VideoUpload";
import AnalysisOverlay from "../components/AnalysisOverlay";
import FeedbackPanel from "../components/FeedbackPanel";
import ImprovementSummary from "../components/ImprovementSummary";
import BeforeAfterView from "../components/BeforeAfterView";
import SkeletonCanvas from "../components/SkeletonCanvas";

const feedbackOptions = [
  "Elbow angle slightly inconsistent",
  "Release timing could be earlier",
  "Strong balance and base"
];

const coachScripts = [
  "Good balance overall. Focus on keeping your elbow aligned through the release.",
  "Your base looks strong. Try releasing the ball slightly earlier.",
  "Nice improvement. Small changes like this add up."
];

const skillRanges = {
  Beginner: [10, 20],
  Intermediate: [6, 12],
  Advanced: [3, 8]
};

const STORAGE_KEY = "smartcoach-profile";

const createAudioContext = () =>
  typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext)
    ? new (window.AudioContext || window.webkitAudioContext)()
    : null;

const useSound = () => {
  const contextRef = useRef(null);

  useEffect(() => {
    contextRef.current = createAudioContext();
    return () => {
      contextRef.current?.close();
    };
  }, []);

  const playClick = () => {
    const ctx = contextRef.current;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 380;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  };

  const playScan = () => {
    const ctx = contextRef.current;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(260, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(740, ctx.currentTime + 0.6);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  };

  const playSwish = () => {
    const ctx = contextRef.current;
    if (!ctx) return;
    const bufferSize = ctx.sampleRate * 0.2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.12;
    source.buffer = buffer;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start();
  };

  return { playClick, playScan, playSwish };
};

const getMetrics = (level) => {
  const [min, max] = skillRanges[level] || skillRanges.Intermediate;
  const randomValue = () => Math.round(min + Math.random() * (max - min));
  return {
    consistency: randomValue(),
    release: randomValue(),
    efficiency: randomValue()
  };
};

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [videoSrc, setVideoSrc] = useState("");
  const [stage, setStage] = useState("profile");
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [metrics, setMetrics] = useState(null);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const videoRef = useRef(null);
  const beforeVideoRef = useRef(null);
  const afterVideoRef = useRef(null);
  const { playClick, playScan, playSwish } = useSound();

  const feedback = useMemo(() => feedbackOptions, []);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (stored) {
      const parsed = JSON.parse(stored);
      setProfile(parsed);
      setStage("upload");
    }
  }, []);

  const speak = (text) => {
    if (!voiceEnabled || typeof window === "undefined") return;
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  const handleProfileSubmit = (data) => {
    const nextProfile = { name: data.name, level: data.level };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfile));
    setProfile(nextProfile);
    setEditingProfile(false);
    setStage("upload");
    playClick();
  };

  const handleUpload = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVideoSrc(url);
    playClick();
  };

  const handleAnalyze = () => {
    if (!videoSrc) return;
    playClick();
    playScan();
    setStage("analysis");
    setAnalysisProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 8 + Math.random() * 10;
      setAnalysisProgress(Math.min(progress, 100));
    }, 180);

    setTimeout(() => {
      clearInterval(interval);
      setAnalysisProgress(100);
      const nextMetrics = getMetrics(profile?.level || "Intermediate");
      setMetrics(nextMetrics);
      setStage("results");
      playSwish();
      speak(coachScripts[Math.floor(Math.random() * coachScripts.length)]);
    }, 2000);
  };

  const handleViewComparison = () => {
    playClick();
    setStage("comparison");
    speak(coachScripts[Math.floor(Math.random() * coachScripts.length)]);
  };

  const handleToggleVoice = () => {
    setVoiceEnabled((prev) => !prev);
    playClick();
  };

  return (
    <main className="min-h-screen bg-grid flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md md:max-w-4xl rounded-[28px] overflow-hidden border border-white/10 shadow-2xl bg-deep-black">
        <Header
          profile={profile}
          onEditProfile={() => setEditingProfile(true)}
          voiceEnabled={voiceEnabled}
          onToggleVoice={handleToggleVoice}
        />
        <div className="relative">
          {stage === "analysis" && <AnalysisOverlay progress={analysisProgress} />}
          <AnimatePresence mode="wait">
            {(stage === "profile" || editingProfile) && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <ProfileSetup onSubmit={handleProfileSubmit} initialProfile={profile} />
              </motion.div>
            )}
            {stage === "upload" && !editingProfile && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <VideoUpload
                  videoSrc={videoSrc}
                  onUpload={handleUpload}
                  onAnalyze={handleAnalyze}
                  videoRef={videoRef}
                  analysisReady={Boolean(videoSrc)}
                />
              </motion.div>
            )}
            {stage === "results" && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-6 py-6 flex flex-col gap-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.4em] text-neon-blue">Analysis Complete</p>
                    <h2 className="text-xl font-semibold mt-2">Shot breakdown</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/50">Coach Voice</span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, index) => (
                        <span
                          key={index}
                          className={`h-3 w-1 rounded-full bg-neon-green/70 wave-bar ${
                            isSpeaking ? "opacity-100" : "opacity-30"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10">
                    <video
                      ref={videoRef}
                      src={videoSrc}
                      className="w-full h-[320px] object-cover"
                      controls
                      controlsList="nodownload noplaybackrate"
                      disablePictureInPicture
                    />
                    <SkeletonCanvas videoRef={videoRef} color="#35d6ff" />
                    <span className="absolute left-4 top-4 px-3 py-1 rounded-full bg-black/60 text-xs">
                      Live Motion Tracking
                    </span>
                  </div>
                  <FeedbackPanel feedback={feedback} />
                </div>
                {metrics && <ImprovementSummary metrics={metrics} />}
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={handleViewComparison}
                  className="button-glow bg-neon-blue text-black font-semibold rounded-xl py-3"
                >
                  View Before vs After
                </motion.button>
              </motion.div>
            )}
            {stage === "comparison" && (
              <motion.div
                key="comparison"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-6 py-6"
              >
                <BeforeAfterView
                  videoSrc={videoSrc}
                  beforeVideoRef={beforeVideoRef}
                  afterVideoRef={afterVideoRef}
                />
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setStage("results")}
                  className="mt-6 button-glow bg-white/10 text-white font-semibold rounded-xl py-3"
                >
                  Back to Results
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <footer className="px-6 py-4 text-[11px] text-white/50 border-t border-white/10">
          Concept prototype. AI analysis, motion tracking, and improvement metrics are simulated for demonstration purposes.
        </footer>
      </div>
      {/* Future AI/computer vision integration would connect here to stream real joint data. */}
    </main>
  );
}
