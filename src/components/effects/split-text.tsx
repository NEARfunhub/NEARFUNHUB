"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SplitTextProps {
  children: string;
  className?: string;
  delay?: number;
  as?: "span" | "div";
  by?: "char" | "word";
}

export function SplitText({
  children,
  className,
  delay = 0,
  as: Tag = "span",
  by = "word",
}: SplitTextProps) {
  const words = children.split(" ").filter(Boolean);
  const chars = children.split("");
  let animIndex = 0;

  return (
    <Tag className={cn("inline", className)}>
      {by === "word"
        ? words.map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              <span className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: delay + animIndex++ * 0.1,
                    duration: 0.7,
                    ease,
                  }}
                >
                  {word}
                </motion.span>
              </span>
              {i < words.length - 1 && <span> </span>}
            </Fragment>
          ))
        : chars.map((char, i) => {
            if (char === " ") {
              return <span key={`space-${i}`}>&nbsp;</span>;
            }

            const index = animIndex++;
            return (
              <span key={`${char}-${i}`} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: delay + index * 0.03,
                    duration: 0.7,
                    ease,
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
    </Tag>
  );
}
