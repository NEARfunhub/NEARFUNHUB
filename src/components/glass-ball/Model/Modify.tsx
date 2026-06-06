"use client";

import { cloneElement, FC, ReactElement } from "react";

import { material } from "./material";
import { ModelRigidBody } from "./RigidBody";

interface ModifyProps {
  children: ReactElement | ReactElement[];
}

export const Modify: FC<ModifyProps> = ({ children }) => {
  const items = Array.isArray(children) ? children : [children];

  return items.map((child, i) => (
    <ModelRigidBody key={child.key ?? i}>
      {cloneElement(child, { material } as Record<string, unknown>)}
    </ModelRigidBody>
  ));
};
