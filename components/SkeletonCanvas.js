"use client";

import { useEffect, useRef } from "react";

const baseSkeleton = {
  head: { x: 0.5, y: 0.16 },
  neck: { x: 0.5, y: 0.24 },
  leftShoulder: { x: 0.4, y: 0.28 },
  rightShoulder: { x: 0.6, y: 0.28 },
  leftElbow: { x: 0.35, y: 0.42 },
  rightElbow: { x: 0.65, y: 0.42 },
  leftWrist: { x: 0.32, y: 0.56 },
  rightWrist: { x: 0.68, y: 0.5 },
  leftHip: { x: 0.45, y: 0.55 },
  rightHip: { x: 0.55, y: 0.55 },
  leftKnee: { x: 0.43, y: 0.74 },
  rightKnee: { x: 0.57, y: 0.74 }
};

const links = [
  ["head", "neck"],
  ["neck", "leftShoulder"],
  ["neck", "rightShoulder"],
  ["leftShoulder", "leftElbow"],
  ["leftElbow", "leftWrist"],
  ["rightShoulder", "rightElbow"],
  ["rightElbow", "rightWrist"],
  ["leftShoulder", "leftHip"],
  ["rightShoulder", "rightHip"],
  ["leftHip", "rightHip"],
  ["leftHip", "leftKnee"],
  ["rightHip", "rightKnee"]
];

export default function SkeletonCanvas({ videoRef, color = "#35d6ff", variant = "live" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let frameId;

    const draw = (time) => {
      const canvas = canvasRef.current;
      const video = videoRef?.current;
      if (!canvas) return;

      const width = video?.clientWidth || canvas.parentElement?.clientWidth || 360;
      const height = video?.clientHeight || 480;

      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      ctx.clearRect(0, 0, width, height);

      const jitter = variant === "after" ? 0.01 : 0.02;
      const swing = Math.sin(time / 500) * jitter;
      const lift = Math.cos(time / 700) * jitter;

      const joints = Object.entries(baseSkeleton).reduce((acc, [key, value]) => {
        const offsetX = key.includes("Wrist") ? swing * 1.4 : swing;
        const offsetY = key.includes("Elbow") ? lift * 1.1 : lift;
        acc[key] = {
          x: value.x + offsetX,
          y: value.y + offsetY
        };
        return acc;
      }, {});

      ctx.lineWidth = 2.2;
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 14;

      links.forEach(([start, end]) => {
        const s = joints[start];
        const e = joints[end];
        ctx.beginPath();
        ctx.moveTo(s.x * width, s.y * height);
        ctx.lineTo(e.x * width, e.y * height);
        ctx.stroke();
      });

      Object.values(joints).forEach((joint) => {
        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.shadowBlur = 18;
        ctx.arc(joint.x * width, joint.y * height, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      frameId = requestAnimationFrame(draw);
    };

    frameId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frameId);
  }, [color, videoRef, variant]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}
