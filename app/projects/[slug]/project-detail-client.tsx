"use client";

import type { Project } from "@/data/projects";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Tag,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";

const cubicBezier = [0.215, 0.61, 0.355, 1] as [number, number, number, number];

function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-5xl w-full mx-4 aspect-video"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={images[currentIndex]}
          alt={`Screenshot ${currentIndex + 1}`}
          fill
          className="object-contain rounded-xl"
        />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
        >
          <X className="w-8 h-8" />
        </button>

        {/* Nav arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={onPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/70 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={onNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/70 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}

        {/* Counter */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-sm">
          {currentIndex + 1} / {images.length}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectDetailClient({ project }: { project: Project }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null
        ? (prev - 1 + project.gallery.length) % project.gallery.length
        : null,
    );
  }, [project.gallery.length]);

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % project.gallery.length : null,
    );
  }, [project.gallery.length]);

  return (
    <div className="relative min-h-screen bg-gray-950 text-white">
      {/* Background effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gray-950">
        <motion.div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[150px]"
          style={{ backgroundColor: `${project.color}10` }}
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full blur-[150px]"
          style={{ backgroundColor: `${project.color}08` }}
          animate={{ scale: [1.2, 1, 1.2] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Header / Back nav */}
      <motion.header
        className="sticky top-0 z-40 backdrop-blur-xl bg-gray-950/80 border-b border-gray-800/50"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: cubicBezier }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-16 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Projects</span>
          </Link>

          <div className="flex items-center gap-3">
            {project.github !== "#" && (
              <motion.a
                href={project.github}
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-emerald-500/50 transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5" />
              </motion.a>
            )}
            {project.link !== "#" && (
              <motion.a
                href={project.link}
                target="_blank"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:text-white hover:border-emerald-500/50 transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink className="w-5 h-5" />
              </motion.a>
            )}
          </div>
        </div>
      </motion.header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 lg:px-16 py-12">
        {/* Hero area */}
        <div className="mb-16">
          {/* Category & Year */}
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: cubicBezier }}
          >
            <span
              className="px-3 py-1 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: `${project.color}40` }}
            >
              {project.category}
            </span>
            <span className="flex items-center gap-1 text-gray-500 text-sm">
              <Calendar className="w-3.5 h-3.5" />
              {project.year}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: cubicBezier }}
          >
            <span style={{ color: project.color }}>{project.title}</span>
          </motion.h1>

          <motion.p
            className="text-xl text-gray-400 mb-6 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: cubicBezier }}
          >
            {project.subtitle}
          </motion.p>

          {/* Tags */}
          <motion.div
            className="flex flex-wrap gap-2 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: cubicBezier }}
          >
            {project.tags.map((tag, i) => (
              <motion.span
                key={tag}
                className="flex items-center gap-1.5 text-xs font-mono text-gray-400 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-800"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.08, type: "spring" }}
              >
                <Tag className="w-3 h-3" style={{ color: project.color }} />
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Hero image */}
        <motion.div
          className="relative mb-16 rounded-2xl overflow-hidden border border-gray-800 group cursor-pointer"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: cubicBezier }}
          onClick={() => openLightbox(0)}
        >
          <div className="relative aspect-video">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-gray-950/60 via-transparent to-transparent" />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <motion.span
                className="text-white text-sm font-medium bg-black/50 px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                Click to view full size
              </motion.span>
            </div>
          </div>

          {/* Colored accent line at bottom */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1"
            style={{ backgroundColor: project.color }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          />
        </motion.div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-3 gap-12 mb-20">
          {/* Description - 2 cols */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: cubicBezier }}
          >
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span
                className="w-10 h-[3px] rounded-full"
                style={{ backgroundColor: project.color }}
              />
              About this project
            </h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              {project.longDescription}
            </p>
          </motion.div>

          {/* Features - 1 col */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: cubicBezier }}
          >
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span
                className="w-10 h-[3px] rounded-full"
                style={{ backgroundColor: project.color }}
              />
              Key Features
            </h2>
            <ul className="space-y-3">
              {project.features.map((feature, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3 text-gray-400 text-sm"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.7 + i * 0.06,
                    duration: 0.4,
                    ease: cubicBezier,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                    style={{ backgroundColor: project.color }}
                  />
                  {feature}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Tech Stack visual */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: cubicBezier }}
        >
          <h2 className="text-2xl font-bold text-white flex items-center gap-3 mb-8">
            <span
              className="w-10 h-[3px] rounded-full"
              style={{ backgroundColor: project.color }}
            />
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-4">
            {project.tags.map((tag, i) => (
              <motion.div
                key={tag}
                className="px-6 py-4 bg-gray-900/60 border border-gray-800 rounded-2xl text-center hover:border-gray-700 transition-colors group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1, type: "spring" }}
                whileHover={{
                  y: -5,
                  borderColor: `${project.color}50`,
                  boxShadow: `0 10px 30px ${project.color}10`,
                }}
              >
                <span
                  className="text-lg font-semibold transition-colors"
                  style={{ color: project.color }}
                >
                  {tag}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Gallery */}
        {project.gallery.length > 1 && (
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease: cubicBezier }}
          >
            <h2 className="text-2xl font-bold text-white flex items-center gap-3 mb-8">
              <span
                className="w-10 h-[3px] rounded-full"
                style={{ backgroundColor: project.color }}
              />
              Screenshots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.gallery.map((img, i) => (
                <motion.div
                  key={i}
                  className="relative aspect-video rounded-xl overflow-hidden border border-gray-800 cursor-pointer group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + i * 0.05 }}
                  whileHover={{ y: -5 }}
                  onClick={() => openLightbox(i)}
                >
                  <Image
                    src={img}
                    alt={`${project.title} screenshot ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <motion.span
                      className="text-white text-xs font-medium bg-black/50 px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                      initial={false}
                    >
                      View
                    </motion.span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA / Links */}
        <motion.div
          className="text-center py-16 border-t border-gray-800"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2, ease: cubicBezier }}
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Interested in this project?
          </h3>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Check out the source code on GitHub or get in touch if you&apos;d
            like to discuss similar projects.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <motion.a
              href={project.github}
              target="_blank"
              className="flex items-center gap-2 px-8 py-4 border border-gray-700 text-white font-semibold rounded-xl hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5" />
              View Source
            </motion.a>
            <motion.a
              href="/#contact"
              className="flex items-center gap-2 px-8 py-4 text-gray-900 font-bold rounded-xl overflow-hidden relative"
              style={{ backgroundColor: project.color }}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 0 30px ${project.color}40`,
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Shimmer */}
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ["-200%", "200%"] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              />
              <span className="relative z-10">Get in Touch</span>
            </motion.a>
          </div>
        </motion.div>
      </main>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <ImageLightbox
            images={project.gallery}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
