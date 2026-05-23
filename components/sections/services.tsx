"use client";

import { motion, useInView } from "framer-motion";
import { Code2, Monitor, Palette, Smartphone } from "lucide-react";
import { useRef, useState } from "react";
import { ScrollReveal } from "../scroll-reveal";

const services = [
  {
    icon: Palette,
    number: "01",
    title: "UI/UX Design",
    description:
      "I design products that are more than pretty. I make them shippable and user-friendly.",
    gradient: "from-pink-500 to-rose-500",
    shadowColor: "rgba(236, 72, 153, 0.3)",
  },
  {
    icon: Code2,
    number: "02",
    title: "Web Development",
    description:
      "Building modern, responsive websites with the latest technologies and best practices.",
    gradient: "from-emerald-500 to-cyan-500",
    shadowColor: "rgba(16, 185, 129, 0.3)",
  },
  {
    icon: Smartphone,
    number: "03",
    title: "App Development",
    description:
      "I build applications that are scalable, efficient, and ready for the real world.",
    gradient: "from-blue-500 to-violet-500",
    shadowColor: "rgba(99, 102, 241, 0.3)",
  },
  {
    icon: Monitor,
    number: "04",
    title: "WinForms Development",
    description:
      "I design desktop applications that are functional, user-friendly and ready to deploy.",
    gradient: "from-amber-500 to-orange-500",
    shadowColor: "rgba(245, 158, 11, 0.3)",
  },
];

function TiltCard({
  children,
  shadowColor,
}: {
  children: React.ReactNode;
  shadowColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotateY(x * 20);
    setRotateX(-y * 20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
        boxShadow:
          rotateX !== 0 || rotateY !== 0
            ? `0 20px 60px ${shadowColor}`
            : "none",
      }}
    >
      {children}
    </motion.div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      className="relative py-40 overflow-hidden"
      ref={sectionRef}
    >
      {/* Animated background glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 70%)",
        }}
        animate={
          isInView
            ? { scale: [0.8, 1.2, 1], opacity: [0, 1, 0.6] }
            : { scale: 0.8, opacity: 0 }
        }
        transition={{ duration: 2, ease: "easeOut" }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-16 relative z-10">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-emerald-400 text-sm font-mono tracking-wider">
              02.
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              My <span className="text-emerald-400">Services</span>
            </h2>
            <div className="h-px flex-1 bg-gray-800 max-w-xs" />
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mt-4">
            I design products that are more than pretty. I make them shippable
            and usable.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 mt-20">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.title} delay={i * 0.15}>
                <TiltCard shadowColor={service.shadowColor}>
                  <motion.div
                    className="group relative p-8 bg-gray-900/50 rounded-2xl border border-gray-800 hover:border-emerald-500/30 transition-all duration-500 overflow-hidden h-full"
                    whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  >
                    {/* Number watermark */}
                    <motion.span
                      className="absolute top-4 right-6 text-8xl font-bold text-gray-800/20 group-hover:text-emerald-500/15 transition-colors duration-500"
                      initial={{ y: 30, opacity: 0, scale: 0.8 }}
                      whileInView={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.1,
                        type: "spring",
                      }}
                    >
                      {service.number}
                    </motion.span>

                    {/* Hover glow — more intense */}
                    <div
                      className={`absolute -inset-1 bg-linear-to-r ${service.gradient} opacity-0 group-hover:opacity-15 rounded-2xl transition-opacity duration-500 blur-xl`}
                    />
                    {/* Top gradient line on hover */}
                    <motion.div
                      className={`absolute top-0 left-0 h-[2px] bg-linear-to-r ${service.gradient} rounded-t-2xl`}
                      initial={{ width: "0%" }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.4 }}
                    />

                    <div className="relative z-10">
                      <motion.div
                        className={`w-16 h-16 rounded-2xl bg-linear-to-r ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}
                        whileHover={{
                          rotate: [0, -10, 10, -5, 5, 0],
                          scale: 1.15,
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>

                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Animated bottom line */}
                      <motion.div
                        className={`h-1 bg-linear-to-r ${service.gradient} rounded-full mt-6`}
                        initial={{ width: 0, opacity: 0 }}
                        whileInView={{ width: "40%", opacity: 1 }}
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                      />
                    </div>
                  </motion.div>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
