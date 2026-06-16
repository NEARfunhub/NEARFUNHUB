"use client";

import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";

import styles from "./glass-ball.module.css";
import { preloadLogoTexture } from "./logo-texture";
import { GlassBallScene } from "./Scene";

export function GlassBallCanvas() {
  useEffect(() => {
    preloadLogoTexture();
  }, []);
  return (
    <div className={styles.scene} aria-hidden>
      <Canvas
        dpr={[1, 2]}
        frameloop="always"
        camera={{ fov: 60, position: [0, 0, 5] }}
        style={{ background: "transparent" }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <GlassBallScene />
      </Canvas>
    </div>
  );
}
