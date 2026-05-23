"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Code2 } from "lucide-react";

export function FloatingObject() {
  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.8, 1.2, 1, 0.8],
  );
  const x = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, 30, -20, 40, 0],
  );

  return (
    <motion.div
      className="fixed left-4 top-1/3 z-30 pointer-events-none hidden 2xl:block"
      style={{ y, x }}
    >
      <motion.div
        className="relative"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ scale }}
      >
        {/* Outer glow */}
        <motion.div
          className="absolute -inset-4 rounded-full bg-emerald-500/20 blur-2xl"
          animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main orb */}
        <motion.div
          className="relative w-14 h-14 rounded-full flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #10b981, #06b6d4)",
            boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)",
            rotate,
          }}
        >
          <Code2 className="w-7 h-7 text-white" />
        </motion.div>

        {/* Orbiting dots */}
        {[0, 120, 240].map((deg, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 w-2 h-2 bg-emerald-400 rounded-full"
            animate={{
              rotate: [deg, deg + 360],
            }}
            transition={{
              duration: 6 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              transformOrigin: "-20px -20px",
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}
