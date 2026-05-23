"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { useRef, useState } from "react";
import { MagneticButton, ScrollReveal } from "../scroll-reveal";

const contactInfo = [
  {
    icon: MapPin,
    title: "Location",
    lines: ["Bien Hoa, Dong Nai, Vietnam", "Saphanxay, Pakse, Laos"],
    color: "#10b981",
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["khamkerd2000@gmail.com"],
    href: "mailto:khamkerd2000@gmail.com",
    color: "#06b6d4",
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+84 353595173 (VN)", "+856 2091081048 (Laos)"],
    color: "#8b5cf6",
  },
];

const socials = [
  {
    icon: Facebook,
    href: "https://web.facebook.com/they8439/",
    label: "Facebook",
    username: "Thayz Panyasak",
    color: "#3b82f6",
  },
  {
    icon: Instagram,
    href: "https://instagram.com/em_they",
    label: "Instagram",
    username: "@em_they",
    color: "#ec4899",
  },
  {
    icon: Github,
    href: "https://github.com/thaypanyasak",
    label: "GitHub",
    username: "thaypanyasak",
    color: "#a78bfa",
  },
];

function GlowingCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, rotateX: -10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.215, 0.61, 0.355, 1] }}
      style={{ perspective: "800px" }}
    >
      {children}
    </motion.div>
  );
}

export function ContactSection() {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  return (
    <section id="contact" className="relative py-40 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-16">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-emerald-400 text-sm font-mono tracking-wider">
              05.
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Get In <span className="text-emerald-400">Touch</span>
            </h2>
            <motion.div
              className="h-px flex-1 bg-gray-800 max-w-xs"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ transformOrigin: "left" }}
            />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-20 mt-20">
          {/* Left - Contact Info */}
          <div className="space-y-8">
            <ScrollReveal direction="left">
              <p className="text-gray-400 text-lg leading-relaxed">
                I&apos;m currently available for freelance work and full-time
                positions. If you have a project in mind or just want to say hi,
                feel free to reach out!
              </p>
            </ScrollReveal>

            <div className="space-y-4">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                return (
                  <GlowingCard key={item.title} delay={i * 0.15}>
                    <motion.div
                      className="flex items-start gap-4 p-5 bg-gray-900/50 rounded-2xl border border-gray-800 hover:border-emerald-500/30 transition-all group relative overflow-hidden"
                      whileHover={{ x: 10, transition: { duration: 0.2 } }}
                    >
                      {/* Glow on hover */}
                      <motion.div
                        className="absolute -inset-1 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"
                        style={{ backgroundColor: `${item.color}10` }}
                      />
                      {/* Animated left accent */}
                      <motion.div
                        className="absolute left-0 top-0 bottom-0 w-0.5"
                        style={{ backgroundColor: item.color }}
                        initial={{ scaleY: 0 }}
                        whileHover={{ scaleY: 1 }}
                      />

                      <motion.div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 relative"
                        style={{ backgroundColor: `${item.color}15` }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring" }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: item.color }}
                        />
                      </motion.div>
                      <div className="relative">
                        <h4 className="text-white font-semibold mb-1 group-hover:text-emerald-400 transition-colors">
                          {item.title}
                        </h4>
                        {item.lines.map((line, j) => (
                          <p key={j} className="text-gray-400 text-sm">
                            {line}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  </GlowingCard>
                );
              })}
            </div>

            {/* Social links */}
            <GlowingCard delay={0.45}>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <motion.span
                  className="w-8 h-0.5 bg-emerald-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: 32 }}
                  transition={{ duration: 0.5 }}
                />
                Find me on
              </h3>
              <div className="flex gap-3">
                {socials.map((social, i) => {
                  const Icon = social.icon;
                  const isHovered = hoveredSocial === social.label;
                  return (
                    <MagneticButton key={social.label}>
                      <motion.a
                        href={social.href}
                        target="_blank"
                        className="flex items-center gap-3 px-5 py-3 bg-gray-900/50 border border-gray-800 rounded-xl transition-colors group relative overflow-hidden"
                        whileHover={{ y: -6, borderColor: `${social.color}50` }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        onMouseEnter={() => setHoveredSocial(social.label)}
                        onMouseLeave={() => setHoveredSocial(null)}
                        data-hover
                      >
                        {/* Background glow */}
                        <AnimatePresence>
                          {isHovered && (
                            <motion.div
                              className="absolute inset-0 rounded-xl"
                              style={{ backgroundColor: `${social.color}10` }}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                            />
                          )}
                        </AnimatePresence>

                        <motion.div
                          animate={
                            isHovered
                              ? { rotate: [0, -10, 10, 0], scale: 1.2 }
                              : { rotate: 0, scale: 1 }
                          }
                          transition={{ duration: 0.4 }}
                        >
                          <Icon
                            className="w-5 h-5 relative"
                            style={{
                              color: isHovered ? social.color : "#9ca3af",
                            }}
                          />
                        </motion.div>
                        <span
                          className="text-sm hidden sm:inline relative transition-colors"
                          style={{ color: isHovered ? "#fff" : "#9ca3af" }}
                        >
                          {social.username}
                        </span>
                      </motion.a>
                    </MagneticButton>
                  );
                })}
              </div>
            </GlowingCard>
          </div>

          {/* Right - CTA Card */}
          <GlowingCard delay={0.2}>
            <motion.div
              className="relative p-10 bg-gray-900/50 rounded-3xl border border-gray-800 overflow-hidden"
              whileHover={{
                borderColor: "rgba(16, 185, 129, 0.3)",
                boxShadow: "0 20px 60px rgba(16, 185, 129, 0.08)",
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Animated background glow orbs */}
              <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-[80px]"
                animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-20 -left-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-[80px]"
                animate={{ scale: [1.3, 1, 1.3], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              <div className="relative z-10">
                <motion.div
                  className="text-6xl mb-6"
                  animate={{ rotate: [0, 14, -8, 14, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 1,
                  }}
                >
                  👋
                </motion.div>

                <h3 className="text-3xl font-bold text-white mb-4">
                  Let&apos;s build something
                  <br />
                  <motion.span
                    className="text-emerald-400 inline-flex items-center gap-2"
                    animate={{
                      textShadow: [
                        "0 0 0px transparent",
                        "0 0 20px rgba(16,185,129,0.3)",
                        "0 0 0px transparent",
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    amazing together
                    <motion.span
                      animate={{ rotate: [0, 20, 0], scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Sparkles className="w-5 h-5" />
                    </motion.span>
                  </motion.span>
                </h3>

                <p className="text-gray-400 mb-8 leading-relaxed">
                  Whether you need a full website, a mobile app, or just a
                  landing page, I&apos;m here to help bring your vision to
                  reality.
                </p>

                <div className="space-y-4">
                  <motion.a
                    href="mailto:khamkerd2000@gmail.com"
                    className="flex items-center justify-center gap-3 w-full px-8 py-4 bg-emerald-500 text-gray-900 font-bold rounded-xl overflow-hidden group relative"
                    whileHover={{
                      scale: 1.03,
                      boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    data-hover
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: ["-200%", "200%"] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3,
                      }}
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Send Email
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </span>
                  </motion.a>

                  <motion.a
                    href="https://github.com/thaypanyasak"
                    target="_blank"
                    className="flex items-center justify-center gap-3 w-full px-8 py-4 border border-gray-700 text-white font-semibold rounded-xl hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    data-hover
                  >
                    <Github className="w-5 h-5" />
                    View GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </GlowingCard>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-6 lg:px-16 mt-32">
        <motion.div
          className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-500 text-sm">
            © 2026 <span className="text-emerald-400">ThayzDev</span>. All
            rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built with Next.js & Framer Motion
          </p>
        </motion.div>
      </div>
    </section>
  );
}
