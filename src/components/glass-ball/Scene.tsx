"use client";

import { useRef } from "react";
import { Environment } from "@react-three/drei";
import { Physics } from "@react-three/rapier";
import { Group, Vector3 } from "three";

import { useAnimatableVec3 } from "@/hooks/glass-ball/useAnimatableVec3";
import { useDeviceOrientationDelta } from "@/hooks/glass-ball/useDeviceOrientationDelta";
import { useMouseMoveDelta } from "@/hooks/glass-ball/useMouseMoveDelta";
import { useScreenPositionDelta } from "@/hooks/glass-ball/useScreenPositionDelta";

import { GlassBallModel } from "./Model";
import { Pointer } from "./Pointer";

const rotation = Math.PI * 0.6;

export function GlassBallScene() {
  const groupRef = useRef<Group>(null);

  const { iterateTarget: iteratePositionTarget } = useAnimatableVec3(
    ({ x, y }) => {
      groupRef.current?.position.set(x, -y, 0);
    },
    0.035,
    0.1
  );

  const { iterateTarget: iterateRotationTarget } = useAnimatableVec3(
    ({ x, y, z }) => {
      groupRef.current?.rotation.set(y * rotation, x * rotation, z * rotation);
    },
    0.035,
    0.1
  );

  useMouseMoveDelta(({ x, y }) => {
    const vec = new Vector3(x, y, 0);
    iteratePositionTarget(vec);
    iterateRotationTarget(vec);
  });

  useScreenPositionDelta(({ x, y }) => {
    const strength = 2;
    const vec = new Vector3(-x * strength, -y * strength, 0);
    iteratePositionTarget(vec);
    iterateRotationTarget(vec);
  });

  useDeviceOrientationDelta(({ gamma, beta }) => {
    const rotationStrength = 0.05;
    const rotationVector = new Vector3(
      gamma * rotationStrength,
      beta * rotationStrength,
      0
    );

    const positionStrength = 0.075;
    const positionVector = new Vector3(
      gamma * positionStrength,
      beta * positionStrength,
      0
    );

    iterateRotationTarget(rotationVector);
    iteratePositionTarget(positionVector);
  });

  return (
    <>
      <Environment
        files="/env/warehouse.hdr"
        environmentIntensity={1}
        background={false}
      />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 3]} intensity={0.6} color={0x33dd77} />

      <Physics gravity={[0, 0, 0]} colliders="hull">
        <group ref={groupRef} scale={1}>
          <Pointer />
          <GlassBallModel />
        </group>
      </Physics>
    </>
  );
}
