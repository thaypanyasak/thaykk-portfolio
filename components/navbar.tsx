"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import {
  Briefcase,
  FolderOpen,
  GraduationCap,
  Home,
  Mail,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { id: "home", icon: Home, label: "Home" },
  { id: "about", icon: User, label: "About" },
  { id: "services", icon: Briefcase, label: "Services" },
  { id: "skills", icon: GraduationCap, label: "Skills" },
  { id: "projects", icon: FolderOpen, label: "Projects" },
  { id: "contact", icon: Mail, label: "Contact" },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollY } = useScroll();

  // Auto-detect active section on scroll using IntersectionObserver
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: "-40% 0px -55% 0px",
          threshold: 0,
        },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  return (
    <motion.nav
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-2"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: hidden ? 0.3 : 1, x: 0 }}
      whileHover={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-2 shadow-2xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="relative group flex items-center justify-center w-12 h-12 rounded-xl transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              data-hover
            >
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    className="absolute inset-0 bg-emerald-500/20 rounded-xl border border-emerald-500/30"
                    layoutId="activeNav"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </AnimatePresence>
              <Icon
                className={`w-5 h-5 relative z-10 transition-colors duration-300 ${
                  isActive
                    ? "text-emerald-400"
                    : "text-gray-400 group-hover:text-white"
                }`}
              />
              {/* Tooltip */}
              <span className="absolute right-16 bg-gray-900 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap border border-gray-700/50 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
                {item.label}
              </span>

              {/* Active dot indicator */}
              {isActive && (
                <motion.div
                  className="absolute -left-1 w-1.5 h-1.5 bg-emerald-400 rounded-full"
                  layoutId="activeDot"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Scroll progress line */}
      <div className="flex justify-center mt-2">
        <div className="w-0.5 h-8 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            className="w-full bg-emerald-400 rounded-full origin-top"
            style={{
              scaleY: (() => {
                const idx = navItems.findIndex((n) => n.id === activeSection);
                return (idx + 1) / navItems.length;
              })(),
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.nav>
  );
}
