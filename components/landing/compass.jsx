"use client";

import { motion, useReducedMotion } from "framer-motion";
import { tools } from "@/data/landing";

const R = 150; // dial radius in the 400x400 viewBox

// A compass dial whose needle points at the tool that's active.
export default function Compass({ active, onPick }) {
  const reduce = useReducedMotion();
  const heading = tools.find((t) => t.id === active)?.heading ?? 0;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div className="absolute inset-[12%] rounded-full bg-compass-gold/10 blur-3xl" />
      <svg viewBox="0 0 400 400" className="relative h-full w-full" role="img" aria-label="Compass pointing at the selected tool">
        <defs>
          <radialGradient id="dial" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#151e35" />
            <stop offset="100%" stopColor="#0a0f1c" />
          </radialGradient>
          <linearGradient id="needle-n" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd27a" />
            <stop offset="100%" stopColor="#f5b942" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="200" r={R + 30} fill="url(#dial)" stroke="#1d2640" strokeWidth="2" />
        <circle cx="200" cy="200" r={R - 18} fill="none" stroke="#1d2640" strokeDasharray="2 6" />

        {/* tick marks every 10 degrees, longer every 30 */}
        {Array.from({ length: 36 }, (_, i) => {
          const long = i % 3 === 0;
          const a = (i * 10 * Math.PI) / 180;
          const r1 = R + 22;
          const r2 = long ? R + 8 : R + 15;
          return (
            <line
              key={i}
              x1={200 + r1 * Math.sin(a)}
              y1={200 - r1 * Math.cos(a)}
              x2={200 + r2 * Math.sin(a)}
              y2={200 - r2 * Math.cos(a)}
              stroke={long ? "#3a4566" : "#262f4a"}
              strokeWidth={long ? 2 : 1}
            />
          );
        })}

        {/* needle */}
        <motion.g
          style={{ originX: "200px", originY: "200px" }}
          animate={{ rotate: heading }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 9 }}
        >
          <polygon points="200,62 214,200 186,200" fill="url(#needle-n)" />
          <polygon points="200,338 214,200 186,200" fill="#2a3450" />
        </motion.g>
        <circle cx="200" cy="200" r="13" fill="#0a0f1c" stroke="#f5b942" strokeWidth="3" />
      </svg>

      {/* tool labels at N / E / S / W */}
      {tools.map((tool) => {
        const pos = {
          0: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
          90: "right-0 top-1/2 translate-x-1/4 -translate-y-1/2",
          180: "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2",
          270: "left-0 top-1/2 -translate-x-1/4 -translate-y-1/2",
        }[tool.heading];
        const on = tool.id === active;
        return (
          <button
            key={tool.id}
            onClick={() => onPick(tool.id)}
            className={`absolute ${pos} whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
              on
                ? "border-compass-gold bg-compass-gold text-compass-night"
                : "border-compass-line bg-compass-panel text-compass-mute hover:text-white"
            }`}
          >
            {tool.name}
          </button>
        );
      })}
    </div>
  );
}
