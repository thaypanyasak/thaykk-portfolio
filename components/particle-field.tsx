"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Particle = {
  w: number;
  h: number;
  left: number;
  top: number;
  color: string;
  baseOpacity: number;
  yTravel: number;
  xTravel: number;
  duration: number;
  delay: number;
};

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    w: Math.random() * 3 + 1,
    h: Math.random() * 3 + 1,
    left: Math.random() * 100,
    top: Math.random() * 100,
    color: i % 3 === 0 ? "#10b981" : i % 3 === 1 ? "#06b6d4" : "#8b5cf6",
    baseOpacity: Math.random() * 0.5 + 0.1,
    yTravel: -30 - Math.random() * 50,
    xTravel: Math.random() * 20 - 10,
    duration: 5 + Math.random() * 10,
    delay: Math.random() * 5,
  }));
}

export function ParticleField() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(generateParticles(40));
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gray-950">
      {/* Large ambient glows */}
      <motion.div
        className="absolute -top-40 -left-40 w-150 h-150 bg-emerald-900/20 rounded-full blur-[150px]"
        animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-125 h-125 bg-cyan-900/20 rounded-full blur-[150px]"
        animate={{ scale: [1.2, 1, 1.2], x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 bg-purple-900/10 rounded-full blur-[130px]"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.w,
            height: p.h,
            left: `${p.left}%`,
            top: `${p.top}%`,
            backgroundColor: p.color,
            opacity: p.baseOpacity,
          }}
          animate={{
            y: [0, p.yTravel, 0],
            x: [0, p.xTravel, 0],
            opacity: [0.1, 0.6, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            'url(\'data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noise)"/%3E%3C/svg%3E\')',
        }}
      />
    </div>
  );
}
