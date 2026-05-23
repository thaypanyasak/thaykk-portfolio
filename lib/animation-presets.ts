// 🎨 ANIMATION CUSTOMIZATION GUIDE
// File này chứa các preset animation patterns bạn có thể sử dụng

import { MotionProps } from "framer-motion";

// ===========================================
// SCROLL REVEAL VARIANTS
// ===========================================

export const fadeInUp: MotionProps = {
  initial: { opacity: 0, y: 75 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.44, 0, 0.22, 1] },
};

export const fadeInDown: MotionProps = {
  initial: { opacity: 0, y: -75 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.44, 0, 0.22, 1] },
};

export const fadeInLeft: MotionProps = {
  initial: { opacity: 0, x: -75 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: [0.44, 0, 0.22, 1] },
};

export const fadeInRight: MotionProps = {
  initial: { opacity: 0, x: 75 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: [0.44, 0, 0.22, 1] },
};

export const scaleIn: MotionProps = {
  initial: { opacity: 0, scale: 0.5 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.8, ease: [0.44, 0, 0.22, 1] },
};

// ===========================================
// HOVER ANIMATIONS
// ===========================================

export const hoverLift: MotionProps = {
  whileHover: { y: -8, scale: 1.02 },
  transition: { duration: 0.3 },
};

export const hoverGlow: MotionProps = {
  whileHover: {
    scale: 1.05,
    boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)",
  },
  whileTap: { scale: 0.95 },
};

// ===========================================
// CONTINUOUS ANIMATIONS
// ===========================================

export const floatAnimation: MotionProps = {
  animate: {
    y: [0, -20, 0],
  },
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

export const pulseAnimation: MotionProps = {
  animate: {
    scale: [1, 1.05, 1],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

export const rotateAnimation: MotionProps = {
  animate: { rotate: 360 },
  transition: {
    duration: 8,
    repeat: Infinity,
    ease: "linear",
  },
};

export const glowAnimation: MotionProps = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(168, 85, 247, 0.4)",
      "0 0 40px rgba(236, 72, 153, 0.6)",
      "0 0 20px rgba(168, 85, 247, 0.4)",
    ],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

// ===========================================
// STAGGER CHILDREN
// ===========================================

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

// ===========================================
// SCROLL-BASED ANIMATIONS
// ===========================================

// Sử dụng với useScroll và useTransform
export const scrollAnimationConfig = {
  // Object theo scroll
  parallax: {
    inputRange: [0, 1],
    outputRange: [0, 300],
  },

  // Fade out khi scroll
  fadeOut: {
    inputRange: [0, 0.5],
    outputRange: [1, 0],
  },

  // Scale khi scroll
  scaleDown: {
    inputRange: [0, 1],
    outputRange: [1, 0.8],
  },

  // Rotate khi scroll
  rotate: {
    inputRange: [0, 1],
    outputRange: [0, 360],
  },
};

// ===========================================
// EXAMPLE USAGE
// ===========================================

/*
import { motion } from "framer-motion";
import { fadeInUp, hoverLift } from "./animation-presets";

// Basic usage
<motion.div {...fadeInUp}>
  Content
</motion.div>

// Combined animations
<motion.div 
  {...fadeInUp}
  {...hoverLift}
>
  Content
</motion.div>

// With custom delay
<motion.div 
  {...fadeInUp}
  transition={{ ...fadeInUp.transition, delay: 0.2 }}
>
  Content
</motion.div>

// Stagger children
<motion.div variants={staggerContainer} initial="hidden" animate="show">
  {items.map((item) => (
    <motion.div key={item.id} variants={staggerItem}>
      {item.content}
    </motion.div>
  ))}
</motion.div>

// Scroll-based with useTransform
const { scrollYProgress } = useScroll();
const y = useTransform(scrollYProgress, 
  scrollAnimationConfig.parallax.inputRange,
  scrollAnimationConfig.parallax.outputRange
);

<motion.div style={{ y }}>
  Parallax content
</motion.div>
*/
