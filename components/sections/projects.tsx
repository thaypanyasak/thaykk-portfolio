"use client";

import { projects } from "@/data/projects";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ScrollReveal } from "../scroll-reveal";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className="relative group"
      initial={{ opacity: 0, y: 100, rotateX: -10 }}
      animate={
        isInView
          ? { opacity: 1, y: 0, rotateX: 0 }
          : { opacity: 0, y: 100, rotateX: -10 }
      }
      transition={{ duration: 1, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: "1200px" }}
    >
      <div
        className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 items-center`}
      >
        {/* Image */}
        <motion.div
          className="lg:w-3/5 relative overflow-hidden rounded-2xl"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.4 }}
        >
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-800 group-hover:border-emerald-500/30 transition-colors">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Color overlay */}
            <motion.div
              className="absolute inset-0 transition-opacity duration-500"
              style={{ backgroundColor: project.color }}
              animate={{ opacity: isHovered ? 0.15 : 0 }}
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-gray-950 via-gray-950/20 to-transparent" />

            {/* Floating category */}
            <motion.div
              className="absolute top-4 left-4"
              initial={{ y: -20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <span
                className="px-3 py-1 rounded-full text-xs font-medium text-white backdrop-blur-xl"
                style={{ backgroundColor: `${project.color}80` }}
              >
                {project.category}
              </span>
            </motion.div>

            {/* Hover reveal: project number */}
            <motion.div
              className="absolute bottom-4 right-4 text-6xl font-black"
              style={{ color: `${project.color}30` }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                isHovered
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.5 }
              }
              transition={{ duration: 0.3 }}
            >
              0{index + 1}
            </motion.div>
          </div>
        </motion.div>

        {/* Content */}
        <div
          className={`lg:w-2/5 ${isEven ? "lg:text-left" : "lg:text-right"}`}
        >
          <motion.span
            className="text-sm font-mono tracking-wider mb-2 block"
            style={{ color: project.color }}
            animate={
              isHovered
                ? { x: isEven ? 10 : -10, letterSpacing: "0.15em" }
                : { x: 0, letterSpacing: "0.05em" }
            }
            transition={{ duration: 0.3 }}
          >
            {project.subtitle}
          </motion.span>

          <motion.h3
            className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors"
            animate={isHovered ? { x: isEven ? 5 : -5 } : { x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {project.title}
          </motion.h3>

          <motion.div
            className="bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-xl p-6 mb-4 shadow-2xl"
            whileHover={{
              borderColor: `${project.color}40`,
              boxShadow: `0 10px 40px ${project.color}10`,
            }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-gray-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </motion.div>

          <div
            className={`flex flex-wrap gap-2 mb-6 ${isEven ? "" : "lg:justify-end"}`}
          >
            {project.tags.map((tag, tagIdx) => (
              <motion.span
                key={tag}
                className="text-xs font-mono text-gray-400 bg-gray-900 px-3 py-1 rounded-full border border-gray-800 hover:border-emerald-500/30 hover:text-emerald-400 transition-colors"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + tagIdx * 0.1, type: "spring" }}
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <div className={`flex gap-4 ${isEven ? "" : "lg:justify-end"}`}>
            <motion.a
              href={project.github}
              target="_blank"
              className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all"
              whileHover={{ scale: 1.2, y: -5, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              data-hover
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a
              href={project.link}
              className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all"
              whileHover={{ scale: 1.2, y: -5, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              data-hover
            >
              <ExternalLink className="w-5 h-5" />
            </motion.a>
            <Link href={`/projects/${project.slug}`}>
              <motion.div
                className="h-11 flex items-center gap-2 px-5 rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all text-sm font-medium"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                data-hover
              >
                View Details
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </Link>
          </div>
        </div>
      </div>

      {/* Divider line */}
      {index < projects.length - 1 && (
        <div className="my-20 flex items-center gap-4">
          <motion.div
            className="h-px flex-1 bg-linear-to-r from-transparent via-gray-800 to-transparent"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      )}
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-40 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-violet-500/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 lg:px-16 relative z-10">
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-emerald-400 text-sm font-mono tracking-wider">
              04.
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              My <span className="text-emerald-400">Projects</span>
            </h2>
            <div className="h-px flex-1 bg-gray-800 max-w-xs" />
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mt-4">
            Handmade projects I&apos;ve built with passion and dedication.
          </p>
        </ScrollReveal>

        <div className="mt-16 space-y-0">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
