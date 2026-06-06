"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sprite, Texture } from "three";

import {
  BALL_COLOR,
  BALL_EMISSIVE,
  INNER_BALL_RADIUS,
  LOGO_SCALE,
} from "../constants";
import {
  getLogoTexture,
  preloadLogoTexture,
  subscribeLogoTexture,
} from "../logo-texture";

export function InnerBall() {
  const [logo, setLogo] = useState<Texture>(() => getLogoTexture());
  const spriteRef = useRef<Sprite>(null);
  const { camera } = useThree();

  useEffect(() => {
    preloadLogoTexture();
    const unsubscribe = subscribeLogoTexture(setLogo);
    return () => {
      unsubscribe();
    };
  }, []);

  useFrame(() => {
    if (spriteRef.current) {
      spriteRef.current.quaternion.copy(camera.quaternion);
    }
  });

  const spriteSize = INNER_BALL_RADIUS * LOGO_SCALE * 1.75;

  return (
    <group renderOrder={100}>
      <mesh renderOrder={100}>
        <sphereGeometry args={[INNER_BALL_RADIUS, 64, 64]} />
        <meshStandardMaterial
          color={BALL_COLOR}
          emissive={BALL_EMISSIVE}
          emissiveIntensity={0.55}
          metalness={0.05}
          roughness={0.35}
        />
      </mesh>

      <sprite
        ref={spriteRef}
        position={[0, 0, INNER_BALL_RADIUS + 0.03]}
        scale={[spriteSize, spriteSize, 1]}
        renderOrder={101}
      >
        <spriteMaterial
          map={logo}
          transparent
          alphaTest={0.02}
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>
    </group>
  );
}
