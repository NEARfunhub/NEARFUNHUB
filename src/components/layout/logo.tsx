"use client";

import Image from "next/image";
import Link from "next/link";
import { BRAND_LOGO_ALT, BRAND_LOGO_SRC, BRAND_NAME } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
  imageClassName?: string;
}

export function Logo({ className, showText = true, imageClassName }: LogoProps) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)}>
      <Image
        src={BRAND_LOGO_SRC}
        alt={BRAND_LOGO_ALT}
        width={32}
        height={32}
        priority
        className={cn("h-8 w-8 shrink-0 rounded-md object-contain", imageClassName)}
      />
      {showText && (
        <span className="hidden text-[15px] font-medium tracking-tight text-foreground min-[380px]:inline">
          {BRAND_NAME}
        </span>
      )}
    </Link>
  );
}
