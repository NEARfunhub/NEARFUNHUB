"use client";

import { useRef } from "react";
import { RapierRigidBody, RigidBody } from "@react-three/rapier";
import { Vector3 } from "three";

import { useAnimatableVec3 } from "@/hooks/glass-ball/useAnimatableVec3";
import { useDeviceOrientationDelta } from "@/hooks/glass-ball/useDeviceOrientationDelta";
import { useMouseMoveDelta } from "@/hooks/glass-ball/useMouseMoveDelta";
import { useScreenPositionDelta } from "@/hooks/glass-ball/useScreenPositionDelta";

import { BallOutline } from "./BallOutline";
import { InnerBall } from "./InnerBall";

const parallax = 1.4;

export function Pointer() {
  const bodyRef = useRef<RapierRigidBody>(null);

  const { iterateTarget } = useAnimatableVec3(
    ({ x, y }) => {
      bodyRef.current?.setNextKinematicTranslation({
        x: x * parallax,
        y: -y * parallax,
        z: 0,
      });
    },
    0.035,
    0.1
  );

  useMouseMoveDelta(({ x, y }) => iterateTarget(new Vector3(x, y, 0)));

  useDeviceOrientationDelta(({ gamma, beta }) => {
    const strength = 0.05;
    iterateTarget(new Vector3(gamma * strength, beta * strength, 0));
  });

  useScreenPositionDelta(({ x, y }) => {
    const strength = 1.5;
    iterateTarget(new Vector3(-x * strength, -y * strength, 0));
  });

  return (
    <RigidBody ref={bodyRef} type="kinematicPosition">
      <group>
        <mesh>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
        <BallOutline />
        <InnerBall />
      </group>
    </RigidBody>
  );
}
