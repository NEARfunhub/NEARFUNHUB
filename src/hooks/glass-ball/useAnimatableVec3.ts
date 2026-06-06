import { useCallback, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";

function lerpFactor(rate: number, delta: number) {
  return 1 - Math.pow(1 - rate, delta * 60);
}

export function useAnimatableVec3(
  onUpdateProp: (vec3: Vector3) => void,
  easeProp = 0.1,
  frictionProp = easeProp * 2.5
) {
  const targetRef = useRef(new Vector3(0, 0, 0));
  const currentRef = useRef(new Vector3(0, 0, 0));
  const onUpdate = useRef(onUpdateProp);

  useEffect(() => {
    onUpdate.current = onUpdateProp;
  }, [onUpdateProp]);

  useFrame((_, delta) => {
    const target = targetRef.current;
    const current = currentRef.current;

    const ease = lerpFactor(easeProp, delta);
    const friction = lerpFactor(frictionProp, delta);

    target.x += (0 - target.x) * friction;
    target.y += (0 - target.y) * friction;
    target.z += (0 - target.z) * friction;

    current.x += (target.x - current.x) * ease;
    current.y += (target.y - current.y) * ease;
    current.z += (target.z - current.z) * ease;

    onUpdate.current(current);
  });

  const iterateTarget = useCallback((vec3: Vector3) => {
    targetRef.current.x += vec3.x;
    targetRef.current.y += vec3.y;
    targetRef.current.z += vec3.z;
  }, []);

  return { iterateTarget };
}
