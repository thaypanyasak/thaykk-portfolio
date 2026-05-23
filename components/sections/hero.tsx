"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const techLogos = [
  { name: "HTML5", src: "/images/html.svg" },
  { name: "CSS3", src: "/images/css.svg" },
  { name: "JavaScript", src: "/images/js.svg" },
  { name: "React", src: "/images/react.svg" },
  { name: "Next.js", src: "/images/Next.js.svg" },
  { name: "Node.js", src: "/images/nodejs.svg" },
  { name: "Tailwind", src: "/images/tailwind.svg" },
  { name: ".NET", src: "/images/dotnet.svg" },
  { name: "SQL", src: "/images/sql.svg" },
  { name: "Figma", src: "/images/figma.svg" },
];

const cubicBezier = [0.215, 0.61, 0.355, 1] as [number, number, number, number];

const letterVariant = {
  hidden: { opacity: 0, y: 50, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: 0.5 + i * 0.04,
      duration: 0.6,
      ease: cubicBezier,
    },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: cubicBezier },
  }),
};

export function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const titleText = "Khamkeuth Panyasak";

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-x-hidden py-20"
    >
      {/* Glowing orbs */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-[100px]"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-violet-500/5 rounded-full blur-[120px]"
        animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,185,129,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Scroll-animated hero content — clipped so it doesn't overlap Tech Stack */}
      <div className="relative z-10 overflow-hidden flex-1 flex items-center">
        <motion.div
          className="w-full max-w-6xl mx-auto px-6 lg:px-16 pointer-events-auto"
          style={{ y, opacity }}
        >
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                custom={0}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-6 animate-border-glow"
              >
                <motion.span
                  className="w-2 h-2 bg-emerald-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-emerald-400 text-sm font-medium tracking-wide">
                  Available for work
                </span>
              </motion.div>

              <motion.p
                custom={1}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="text-gray-400 text-lg mb-4"
              >
                Hello, I&apos;m
              </motion.p>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="flex flex-wrap justify-center lg:justify-start">
                  {titleText.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      custom={i}
                      variants={letterVariant}
                      initial="hidden"
                      animate="visible"
                      className="inline-block bg-linear-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text text-transparent animate-text-glow"
                      style={{ marginRight: char === " " ? "0.3em" : "0" }}
                      whileHover={{
                        scale: 1.2,
                        transition: { type: "spring", stiffness: 400 },
                      }}
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <motion.div
                custom={3}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mb-8"
              >
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="h-0.5 w-12 bg-emerald-500" />
                  <RotatingText
                    texts={[
                      "Frontend Developer",
                      "React Developer",
                      "Next.js Developer",
                      "UI/UX Designer",
                      "Full Stack Developer",
                    ]}
                  />
                </div>
              </motion.div>

              <motion.p
                custom={4}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="text-gray-400 text-lg max-w-lg mb-10 leading-relaxed mx-auto lg:mx-0"
              >
                I bring ideas to life through smooth, pixel-perfect interfaces
                tailored to each project&apos;s needs. Specializing in Frontend
                Development with React, Next.js & modern web technologies.
              </motion.p>

              <motion.div
                custom={5}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="flex gap-4 justify-center lg:justify-start"
              >
                <motion.a
                  href="#contact"
                  className="group relative px-8 py-4 bg-emerald-500 text-gray-900 font-bold rounded-xl overflow-hidden"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  data-hover
                >
                  {/* Shimmer */}
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-transparent via-white/25 to-transparent"
                    animate={{ x: ["-200%", "200%"] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    Hire Me{" "}
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </span>
                </motion.a>
                <motion.a
                  href="#projects"
                  className="px-8 py-4 border border-gray-600 text-white font-semibold rounded-xl hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-hover
                >
                  View Projects
                </motion.a>
              </motion.div>
            </div>

            {/* Hero Image */}
            <motion.div
              className="flex-1 relative"
              style={{ y: imageY }}
              initial={{ opacity: 0, scale: 0.5, rotateY: -30 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.5,
                ease: [0.215, 0.61, 0.355, 1],
              }}
            >
              <HeroImage />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Tech marquee — outside the scroll-fading wrapper so it stays visible */}
      <motion.div
        className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-16 mt-16 pb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2, ease: cubicBezier }}
      >
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            className="h-px flex-1 bg-linear-to-r from-transparent to-gray-700"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            style={{ transformOrigin: "right" }}
          />
          <span className="text-gray-500 text-sm font-medium tracking-wider uppercase">
            Tech Stack
          </span>
          <motion.div
            className="h-px flex-1 bg-linear-to-l from-transparent to-gray-700"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            style={{ transformOrigin: "left" }}
          />
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-gray-950 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-gray-950 to-transparent z-10" />
          <motion.div
            className="flex gap-12 items-center"
            animate={{ x: [0, -800] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            {[...techLogos, ...techLogos, ...techLogos].map((logo, i) => (
              <motion.div
                key={i}
                className="shrink-0 flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-default"
                whileHover={{ scale: 1.3, y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
                <span className="text-xs text-gray-500">{logo.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-gray-500 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 bg-emerald-400 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function RotatingText({ texts }: { texts: string[] }) {
  return (
    <div className="h-8 overflow-hidden">
      <motion.div
        animate={{ y: texts.map((_, i) => -i * 32) }}
        transition={{
          duration: texts.length * 3,
          repeat: Infinity,
          ease: "easeInOut",
          times: texts.map((_, i) => i / texts.length),
        }}
      >
        {texts.map((text, i) => (
          <div
            key={i}
            className="h-8 flex items-center text-xl text-emerald-400 font-semibold"
          >
            {text}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function HeroImage() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), {
    stiffness: 200,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), {
    stiffness: 200,
    damping: 25,
  });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={ref}
      className="relative w-80 h-80 md:w-96 md:h-96 mx-auto"
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* Rotating conic border */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, #10b981, transparent, #06b6d4, transparent, #8b5cf6, transparent, #10b981)",
            padding: "3px",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-full h-full rounded-full bg-gray-950" />
        </motion.div>

        {/* Inner glow ring */}
        <motion.div
          className="absolute inset-2 rounded-full border border-emerald-500/20"
          animate={{ scale: [1, 1.02, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Photo */}
        <div className="absolute inset-4 rounded-full overflow-hidden">
          <Image
            src="/images/khamkeuth2.png"
            alt="Khamkeuth Panyasak"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
      </motion.div>

      {/* Floating badge - Experience (transform Z for 3D depth) */}
      <motion.div
        className="absolute -left-4 top-20 bg-gray-800/90 backdrop-blur-xl border border-gray-700/50 rounded-2xl px-4 py-3 shadow-2xl"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1, y: [0, -10, 0] }}
        transition={{
          x: { delay: 1.2, duration: 0.6 },
          opacity: { delay: 1.2, duration: 0.6 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 0 20px rgba(16, 185, 129, 0.2)",
        }}
      >
        <div className="flex items-center gap-2">
          <motion.span
            className="text-2xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
          >
            💻
          </motion.span>
          <div>
            <div className="text-xs text-gray-400">Experience</div>
            <div className="text-white font-bold">4+ Years</div>
          </div>
        </div>
      </motion.div>

      {/* Floating badge - Projects */}
      <motion.div
        className="absolute -right-4 bottom-20 bg-gray-800/90 backdrop-blur-xl border border-gray-700/50 rounded-2xl px-4 py-3 shadow-2xl"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1, y: [0, 10, 0] }}
        transition={{
          x: { delay: 1.5, duration: 0.6 },
          opacity: { delay: 1.5, duration: 0.6 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
        }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 0 20px rgba(6, 182, 212, 0.2)",
        }}
      >
        <div className="flex items-center gap-2">
          <motion.span
            className="text-2xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          >
            🚀
          </motion.span>
          <div>
            <div className="text-xs text-gray-400">Projects</div>
            <div className="text-white font-bold">12+ Done</div>
          </div>
        </div>
      </motion.div>

      {/* Orbiting dot */}
      <motion.div
        className="absolute w-3 h-3 bg-emerald-400 rounded-full shadow-lg shadow-emerald-500/50"
        style={{ top: "50%", left: "50%", marginTop: -6, marginLeft: -6 }}
        animate={{
          x: [0, 180, 0, -180, 0],
          y: [-180, 0, 180, 0, -180],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
