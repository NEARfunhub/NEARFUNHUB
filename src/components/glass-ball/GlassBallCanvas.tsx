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
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <GlassBallScene />
      </Canvas>
    </div>
  );
}
