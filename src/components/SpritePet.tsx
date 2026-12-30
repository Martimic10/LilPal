"use client";

import { ANIMATION_META, type PetAnimation, type PetId } from "@/lib/pets";
import { usePageVisible } from "@/hooks/usePageVisible";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type SpritePetProps = {
  pet: PetId;
  animation?: PetAnimation;
  size?: number;
  facing?: "left" | "right";
  playing?: boolean;
  className?: string;
  label?: string;
};

export function SpritePet({
  pet,
  animation = "idle",
  size = 64,
  facing = "right",
  playing = true,
  className = "",
  label,
}: SpritePetProps) {
  const reduced = usePrefersReducedMotion();
  const visible = usePageVisible();
  const meta = ANIMATION_META[animation];
  const animate = playing && visible && !reduced;
  const duration = meta.frames / meta.fps;

  return (
    <span
      className={`sprite-sheet inline-block ${animate ? "sprite-animated" : ""} ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        width: size,
        height: size,
        backgroundImage: `url(/pets/${pet}/${animation}.png)`,
        backgroundSize: `${meta.frames * size}px ${size}px`,
        transform: facing === "left" ? "scaleX(-1)" : undefined,
        ["--frames" as string]: meta.frames,
        ["--size" as string]: size,
        ["--duration" as string]: `${duration}s`,
      }}
    />
  );
}
