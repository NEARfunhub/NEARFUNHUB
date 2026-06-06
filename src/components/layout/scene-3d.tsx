"use client";

import type React from "react";
import { motion } from "framer-motion";

const orbs = [
  { size: 320, x: "-8%", y: "-5%", delay: 0, color: "near-green" },
  { size: 240, x: "78%", y: "8%", delay: 0.3, color: "near-green-dim" },
  { size: 180, x: "65%", y: "55%", delay: 0.6, color: "near-green-faint" },
];

const rings = [
  { size: 280, x: "12%", y: "42%", delay: 0.2, duration: 22 },
  { size: 200, x: "72%", y: "28%", delay: 0.5, duration: 18 },
];

const cubes = [
  { size: 56, x: "10%", y: "22%", delay: 0, rotate: 18 },
  { size: 40, x: "85%", y: "18%", delay: 0.5, rotate: -24 },
  { size: 48, x: "90%", y: "62%", delay: 0.8, rotate: 32 },
];

export function Scene3D() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      {orbs.map((orb, i) => (
        <motion.div
          key={`orb-${i}`}
          className={`orb-3d orb-3d--${orb.color} absolute rounded-full`}
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0.35, 0.5, 0.35],
            scale: [1, 1.06, 1],
            y: [0, -20, 0],
          }}
          transition={{
            opacity: { duration: 1, delay: orb.delay },
            scale: { duration: 8 + i, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 10 + i * 2, repeat: Infinity, ease: "easeInOut", delay: orb.delay },
          }}
        />
      ))}

      {rings.map((ring, i) => (
        <motion.div
          key={`ring-${i}`}
          className="ring-3d absolute rounded-full border"
          style={{
            width: ring.size,
            height: ring.size,
            left: ring.x,
            top: ring.y,
          }}
          initial={{ opacity: 0, rotateX: 60 }}
          animate={{
            opacity: [0.15, 0.28, 0.15],
            rotateX: [55, 65, 55],
            rotateZ: [0, 360],
          }}
          transition={{
            opacity: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            rotateX: { duration: ring.duration, repeat: Infinity, ease: "easeInOut" },
            rotateZ: { duration: ring.duration * 1.5, repeat: Infinity, ease: "linear" },
          }}
        />
      ))}

      {cubes.map((cube, i) => (
        <motion.div
          key={`cube-${i}`}
          className="cube-3d absolute"
          style={
            {
              left: cube.x,
              top: cube.y,
              width: cube.size,
              height: cube.size,
              "--cube-half": `${cube.size / 2}px`,
            } as React.CSSProperties
          }
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: [0.2, 0.35, 0.2],
            y: [0, -14, 0],
            rotateX: [cube.rotate, cube.rotate + 10, cube.rotate],
            rotateY: [cube.rotate * 0.5, cube.rotate * 0.5 + 14, cube.rotate * 0.5],
          }}
          transition={{
            opacity: { duration: 0.8, delay: cube.delay },
            y: { duration: 7 + i, repeat: Infinity, ease: "easeInOut", delay: cube.delay },
            rotateX: { duration: 9 + i, repeat: Infinity, ease: "easeInOut", delay: cube.delay },
            rotateY: { duration: 8 + i, repeat: Infinity, ease: "easeInOut", delay: cube.delay },
          }}
        >
          <div className="cube-3d-face cube-3d-face--front" />
          <div className="cube-3d-face cube-3d-face--back" />
          <div className="cube-3d-face cube-3d-face--right" />
          <div className="cube-3d-face cube-3d-face--left" />
          <div className="cube-3d-face cube-3d-face--top" />
          <div className="cube-3d-face cube-3d-face--bottom" />
        </motion.div>
      ))}

      <motion.div
        className="absolute left-1/2 top-[32%] h-px w-[min(720px,92vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-foreground/15 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
    </div>
  );
}
