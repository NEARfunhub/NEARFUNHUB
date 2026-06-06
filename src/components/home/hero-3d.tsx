"use client";

import { motion } from "framer-motion";

export function Hero3D() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      aria-hidden
    >
      <motion.div
        className="hero-prism absolute"
        initial={{ opacity: 0, rotateY: -30, scale: 0.85 }}
        animate={{
          opacity: 1,
          rotateY: [-12, 12, -12],
          rotateX: [8, 14, 8],
          y: [0, -16, 0],
        }}
        transition={{
          opacity: { duration: 1 },
          rotateY: { duration: 14, repeat: Infinity, ease: "easeInOut" },
          rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <div className="hero-prism-face hero-prism-face--1" />
        <div className="hero-prism-face hero-prism-face--2" />
        <div className="hero-prism-face hero-prism-face--3" />
        <div className="hero-prism-face hero-prism-face--4" />
      </motion.div>

      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="hero-orbit absolute rounded-full border border-foreground/10"
          style={{
            width: 180 + i * 80,
            height: 180 + i * 80,
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 20 + i * 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
