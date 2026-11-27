"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

// Quiet entrance: a short rise + fade, once. Fade only when the user prefers reduced motion.
export default function Reveal({ children, delay = 0, y = 12, className }: RevealProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      // Start as soon as a sliver is on screen, so content never looks missing while you scroll.
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
