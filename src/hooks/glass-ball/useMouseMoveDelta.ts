import { useEffect, useRef } from "react";
import { Vector2 } from "three";

const SENSITIVITY = 2;

function normalize(clientX: number, clientY: number) {
  return new Vector2(
    (clientX / window.innerWidth - 0.5) * 2,
    (clientY / window.innerHeight - 0.5) * 2
  );
}

export function useMouseMoveDelta(onUpdateProp: (delta: Vector2) => void) {
  const onUpdate = useRef(onUpdateProp);
  const prevRef = useRef<Vector2 | null>(null);

  useEffect(() => {
    onUpdate.current = onUpdateProp;
  }, [onUpdateProp]);

  useEffect(() => {
    const handler = (evt: MouseEvent) => {
      const current = normalize(evt.clientX, evt.clientY);

      if (!prevRef.current) {
        prevRef.current = current.clone();
        return;
      }

      const delta = new Vector2(
        (current.x - prevRef.current.x) * SENSITIVITY,
        (current.y - prevRef.current.y) * SENSITIVITY
      );

      prevRef.current.copy(current);
      onUpdate.current(delta);
    };

    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);
}
