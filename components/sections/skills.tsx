"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "../scroll-reveal";

const skills = [
  { name: "HTML5", icon: "/images/html.svg", level: 95, color: "#E34F26" },
  { name: "CSS3", icon: "/images/css.svg", level: 95, color: "#1572B6" },
  { name: "JavaScript", icon: "/images/js.svg", level: 75, color: "#F7DF1E" },
  { name: "React", icon: "/images/react.svg", level: 80, color: "#61DAFB" },
  { name: "Next.js", icon: "/images/Next.js.svg", level: 70, color: "#ffffff" },
  {
    name: ".NET / C#",
    icon: "/images/dotnet.svg",
    level: 85,
    color: "#512BD4",
  },
  { name: "Node.js", icon: "/images/nodejs.svg", level: 70, color: "#339933" },
  { name: "SQL", icon: "/images/sql.svg", level: 80, color: "#4479A1" },
  {
    name: "Tailwind",
    icon: "/images/tailwind.svg",
    level: 85,
    color: "#06B6D4",
  },
  { name: "Figma", icon: "/images/figma.svg", level: 90, color: "#F24E1E" },
];

function AnimatedNumber({
  value,
  isInView,
}: {
  value: number;
  isInView: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setDisplay(0);
      return;
    }
    let start = 0;
    const duration = 1500;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * value);
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, value]);

  return <>{display}%</>;
}

function SkillBar({
  skill,
  index,
}: {
  skill: (typeof skills)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="group relative p-5 bg-gray-900/50 rounded-2xl border border-gray-800 hover:border-emerald-500/30 transition-all duration-300"
      initial={{
        opacity: 0,
        x: index % 2 === 0 ? -60 : 60,
        rotateY: index % 2 === 0 ? -15 : 15,
      }}
      animate={
        isInView
          ? { opacity: 1, x: 0, rotateY: 0 }
          : {
              opacity: 0,
              x: index % 2 === 0 ? -60 : 60,
              rotateY: index % 2 === 0 ? -15 : 15,
            }
      }
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      whileHover={{
        scale: 1.03,
        y: -6,
        boxShadow: `0 20px 40px ${skill.color}20`,
      }}
    >
      {/* Hover glow inside card */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${skill.color}08, transparent 70%)`,
        }}
      />

      <div className="flex items-center gap-4 mb-3 relative z-10">
        <motion.div
          className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center group-hover:bg-gray-700 transition-colors relative overflow-hidden"
          whileHover={{ rotate: [0, -15, 15, -5, 0], scale: 1.15 }}
          transition={{ duration: 0.5 }}
        >
          {/* Icon glow */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity"
            style={{
              background: `radial-gradient(circle, ${skill.color}, transparent)`,
            }}
          />
          <Image
            src={skill.icon}
            alt={skill.name}
            width={28}
            height={28}
            className="w-7 h-7 relative z-10"
          />
        </motion.div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white font-medium">{skill.name}</span>
            <motion.span
              className="text-sm font-mono font-bold"
              style={{ color: skill.color }}
              initial={{ opacity: 0, scale: 0 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
              }
              transition={{ delay: 0.8 + index * 0.08, type: "spring" }}
            >
              <AnimatedNumber value={skill.level} isInView={isInView} />
            </motion.span>
          </div>
          {/* Progress bar */}
          <div className="h-2.5 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full relative"
              style={{
                background: `linear-gradient(90deg, ${skill.color}60, ${skill.color})`,
              }}
              initial={{ width: 0 }}
              animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
              transition={{
                duration: 1.5,
                delay: 0.3 + index * 0.08,
                ease: [0.215, 0.61, 0.355, 1],
              }}
            >
              {/* Pulse dot at end */}
              <motion.div
                className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                style={{
                  backgroundColor: skill.color,
                  boxShadow: `0 0 10px ${skill.color}`,
                }}
                animate={
                  isInView ? { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] } : {}
                }
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: 1.5 + index * 0.1,
                }}
              />
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: 2 + index * 0.2,
                  repeatDelay: 4,
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-40 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px]" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 lg:px-16 relative z-10">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-emerald-400 text-sm font-mono tracking-wider">
              03.
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              My <span className="text-emerald-400">Skills</span>
            </h2>
            <div className="h-px flex-1 bg-gray-800 max-w-xs" />
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mt-4">
            Technologies and tools I use to bring products to life.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 mt-20">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
