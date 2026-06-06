import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector2 } from "three";

function lerpFactor(rate: number, delta: number) {
  return 1 - Math.pow(1 - rate, delta * 60);
}

export function useSmoothMouseFollow(
  onUpdateProp: (delta: Vector2) => void,
  smoothness = 0.07
) {
  const onUpdate = useRef(onUpdateProp);
  const target = useRef(new Vector2(0, 0));
  const current = useRef(new Vector2(0, 0));
  const previous = useRef(new Vector2(0, 0));

  useEffect(() => {
    onUpdate.current = onUpdateProp;
  }, [onUpdateProp]);

  useEffect(() => {
    const handler = (evt: MouseEvent) => {
      target.current.set(
        (evt.clientX / window.innerWidth - 0.5) * 2,
        (evt.clientY / window.innerHeight - 0.5) * 2
      );
    };

    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  useFrame((_, delta) => {
    const t = lerpFactor(smoothness, delta);
    current.current.lerp(target.current, t);

    const dx = current.current.x - previous.current.x;
    const dy = current.current.y - previous.current.y;
    previous.current.copy(current.current);

    if (Math.abs(dx) > 0.0001 || Math.abs(dy) > 0.0001) {
      onUpdate.current(new Vector2(dx, dy));
    }
  });
}
