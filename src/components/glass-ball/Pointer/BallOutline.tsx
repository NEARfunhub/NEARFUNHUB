"use client";

import { BALL_COLOR, INNER_BALL_RADIUS } from "../constants";

export function BallOutline() {
  return (
    <mesh renderOrder={99}>
      <sphereGeometry args={[INNER_BALL_RADIUS * 1.04, 48, 48]} />
      <meshBasicMaterial
        color={BALL_COLOR}
        wireframe
        transparent
        opacity={0.28}
        depthWrite={false}
      />
    </mesh>
  );
}
