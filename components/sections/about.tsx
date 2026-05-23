"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Calendar, Globe, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { ScrollReveal } from "../scroll-reveal";

const stats = [
  { number: "4+", label: "Years Experience", color: "#10b981" },
  { number: "12+", label: "Projects Done", color: "#06b6d4" },
  { number: "04+", label: "Open Source", color: "#8b5cf6" },
  { number: "∞", label: "Passion", color: "#f59e0b" },
];

function AnimatedCounter({
  value,
  label,
  color,
  index,
}: {
  value: string;
  label: string;
  color: string;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      className="text-center relative cursor-default"
      initial={{ opacity: 0, y: 50, rotateY: -30 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotateY: 0 }
          : { opacity: 0, y: 50, rotateY: -30 }
      }
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: "800px" }}
    >
      {/* Glow behind number */}
      <motion.div
        className="absolute inset-0 rounded-xl blur-2xl"
        style={{ backgroundColor: color }}
        animate={{ opacity: isHovered ? 0.15 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="text-4xl md:text-5xl font-bold mb-2 relative"
        style={{ color }}
        initial={{ scale: 0, rotateX: 90 }}
        animate={
          isInView ? { scale: 1, rotateX: 0 } : { scale: 0, rotateX: 90 }
        }
        transition={{
          duration: 0.7,
          delay: 0.3 + index * 0.15,
          type: "spring",
          stiffness: 200,
        }}
        whileHover={{ scale: 1.2, textShadow: `0 0 30px ${color}` }}
      >
        {value}
        {/* Sparkle on hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.span
              className="absolute -top-2 -right-2"
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 45 }}
            >
              <Sparkles className="w-4 h-4" style={{ color }} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="text-sm text-gray-400"
        animate={isHovered ? { color: "#fff" } : { color: "#9ca3af" }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}

function ParallaxImage() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 300,
    damping: 30,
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
    <div className="relative group" style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        className="relative w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden"
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.3 }}
      >
        {/* Animated border glow */}
        <motion.div
          className="absolute -inset-1 rounded-2xl blur-sm"
          style={{
            background:
              "linear-gradient(135deg, #10b981, #06b6d4, #8b5cf6, #10b981)",
            backgroundSize: "300% 300%",
          }}
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative rounded-2xl overflow-hidden border-2 border-gray-800 group-hover:border-emerald-500/50 transition-colors">
          <Image
            src="/images/khamkeuth3.png"
            alt="Khamkeuth Panyasak"
            width={400}
            height={400}
            className="object-cover w-full h-full"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-transparent to-transparent" />

          {/* Scan line effect */}
          <motion.div
            className="absolute inset-0 bg-linear-to-b from-emerald-500/5 via-transparent to-transparent"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ height: "50%" }}
          />
        </div>
      </motion.div>

      {/* Experience badge with pulse */}
      <motion.div
        className="absolute -bottom-4 -right-4 bg-gray-900/90 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-4 shadow-2xl"
        initial={{ scale: 0, rotate: -20 }}
        whileInView={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
        whileHover={{
          scale: 1.1,
          boxShadow: "0 0 30px rgba(16, 185, 129, 0.3)",
        }}
      >
        <div className="text-center">
          <motion.div
            className="text-3xl font-bold text-emerald-400"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            4+
          </motion.div>
          <div className="text-xs text-gray-400">
            Years
            <br />
            Experience
          </div>
        </div>
      </motion.div>

      {/* Floating decorative dot */}
      <motion.div
        className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/40"
        animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative py-40 overflow-hidden">
      {/* Section header */}
      <div className="max-w-6xl mx-auto px-6 lg:px-16">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-emerald-400 text-sm font-mono tracking-wider">
              01.
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              About <span className="text-emerald-400">Me</span>
            </h2>
            <motion.div
              className="h-[1px] flex-1 bg-gray-800 max-w-xs"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ transformOrigin: "left" }}
            />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-20 mt-16">
          {/* Image column */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <ParallaxImage />
          </ScrollReveal>

          {/* Content column */}
          <div className="lg:col-span-3 space-y-6">
            <ScrollReveal direction="right">
              <p className="text-gray-300 text-lg leading-relaxed">
                Hi, my name is{" "}
                <motion.span
                  className="text-emerald-400 font-semibold inline-block"
                  whileHover={{
                    scale: 1.05,
                    textShadow: "0 0 20px rgba(16, 185, 129, 0.5)",
                  }}
                >
                  Khamkeuth Panyasak
                </motion.span>{" "}
                and I specialize in Frontend Development with a focus on{" "}
                <motion.span
                  className="text-emerald-400 font-semibold inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  React & Next.js
                </motion.span>
                . I have dedicated myself to crafting beautiful, performant user
                interfaces and web applications, continually striving to push
                the boundaries of what&apos;s possible with modern frontend
                technologies.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <InfoItem
                  icon={<Calendar className="w-4 h-4" />}
                  label="Date of Birth"
                  value="22/09/2000"
                  index={0}
                />
                <InfoItem
                  icon={<Globe className="w-4 h-4" />}
                  label="Nationality"
                  value="Laos, VietNam"
                  index={1}
                />
                <InfoItem
                  icon={<MapPin className="w-4 h-4" />}
                  label="Address"
                  value="Bien Hoa, Dong Nai, VN"
                  index={2}
                />
                <InfoItem
                  icon={<Mail className="w-4 h-4" />}
                  label="Email"
                  value="khamkerd2000@gmail.com"
                  index={3}
                />
                <InfoItem
                  icon={<Phone className="w-4 h-4" />}
                  label="Phone (VN)"
                  value="+84 353595173"
                  index={4}
                />
                <InfoItem
                  icon={<Phone className="w-4 h-4" />}
                  label="Phone (Laos)"
                  value="+856 2099008363"
                  index={5}
                />
              </div>
            </ScrollReveal>

            {/* Education */}
            <ScrollReveal direction="right" delay={0.2}>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <motion.span
                    className="w-8 h-[2px] bg-emerald-500"
                    initial={{ width: 0 }}
                    whileInView={{ width: 32 }}
                    transition={{ duration: 0.5 }}
                  />
                  Education
                </h3>
                <div className="space-y-4">
                  <EducationItem
                    school="Dong Nai Technology University"
                    period="2021 - 2025"
                    degree="Information Technology"
                    description="Bachelor's degree majoring in IT. In-depth knowledge in programming, software development, and IT systems."
                    index={0}
                  />
                  <EducationItem
                    school="Phonexay School"
                    period="2013 - 2019"
                    degree="Basic of Computer"
                    description="Learned essential computer skills including Microsoft Word, Excel, and PowerPoint."
                    index={1}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Stats */}
        <ScrollReveal className="mt-20">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl relative overflow-hidden"
            whileHover={{ borderColor: "rgba(16, 185, 129, 0.2)" }}
          >
            {/* Animated gradient line at top */}
            <motion.div
              className="absolute top-0 left-0 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, #10b981, #06b6d4, #8b5cf6, #f59e0b)",
              }}
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />

            {stats.map((stat, i) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.number}
                label={stat.label}
                color={stat.color}
                index={i}
              />
            ))}
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function InfoItem({
  icon,
  label,
  value,
  index,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-xl border border-gray-800 hover:border-emerald-500/30 transition-colors group cursor-default relative overflow-hidden"
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ x: 5, backgroundColor: "rgba(16, 185, 129, 0.05)" }}
    >
      {/* Animated left accent line */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-0.5 bg-emerald-500"
        initial={{ scaleY: 0 }}
        whileHover={{ scaleY: 1 }}
        style={{ transformOrigin: "top" }}
      />

      <motion.div
        className="text-emerald-400"
        whileHover={{ scale: 1.3, rotate: 10 }}
        transition={{ type: "spring" }}
      >
        {icon}
      </motion.div>
      <div>
        <div className="text-xs text-gray-500">{label}</div>
        <div className="text-sm text-gray-300 group-hover:text-white transition-colors">
          {value}
        </div>
      </div>
    </motion.div>
  );
}

function EducationItem({
  school,
  period,
  degree,
  description,
  index,
}: {
  school: string;
  period: string;
  degree: string;
  description: string;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="relative pl-8 border-l-2 border-gray-800 hover:border-emerald-500/50 transition-colors pb-6 last:pb-0 group"
      initial={{ opacity: 0, x: 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.2,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      whileHover={{ x: 5 }}
    >
      {/* Animated dot */}
      <motion.div
        className="absolute left-0 top-0 w-3 h-3 -translate-x-[7px] rounded-full border-2 border-emerald-500 bg-gray-950 group-hover:bg-emerald-500 transition-colors"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ type: "spring", delay: 0.3 + index * 0.2 }}
      />
      {/* Pulse ring on the dot */}
      <motion.div
        className="absolute left-0 top-0 w-3 h-3 -translate-x-[7px] rounded-full border border-emerald-500/50"
        animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mb-1">
        <h4 className="text-white font-semibold group-hover:text-emerald-400 transition-colors">
          {school}
        </h4>
        <motion.span
          className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full w-fit"
          whileHover={{
            scale: 1.1,
            backgroundColor: "rgba(16, 185, 129, 0.2)",
          }}
        >
          {period}
        </motion.span>
      </div>
      <p className="text-emerald-400 text-sm font-medium mb-1">{degree}</p>
      <p className="text-gray-400 text-sm">{description}</p>
    </motion.div>
  );
}
