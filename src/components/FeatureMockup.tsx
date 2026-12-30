"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import { SpritePet } from "@/components/SpritePet";

const MOCKUP_WIDTH = 1608;
const MOCKUP_HEIGHT = 978;

export function FeatureMockup({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const [petSize, setPetSize] = useState(72);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const update = () => {
      setPetSize(Math.max(32, Math.min(88, Math.round(node.clientWidth * 0.075))));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className={`relative mx-auto w-full ${className}`}>
      <SiteImage
        src="/feature-mockup.png"
        alt="Mac desktop showing the Dock"
        width={MOCKUP_WIDTH}
        height={MOCKUP_HEIGHT}
        lazy
        className="h-auto w-full drop-shadow-[0_18px_28px_rgba(37,34,31,0.16)]"
      />

      <div
        className="pointer-events-none absolute overflow-hidden"
        style={{
          left: "1.990%",
          top: "5.112%",
          width: "96.082%",
          height: "88.344%",
        }}
      >
        <p className="sr-only">A LilPal ghost walking on the Mac Dock</p>
        <WalkingPet reduced={!!reduced} size={petSize} />
      </div>
    </div>
  );
}

function WalkingPet({ reduced, size }: { reduced: boolean; size: number }) {
  if (reduced) {
    return (
      <div className="absolute bottom-[13.6%] left-[16%]">
        <SpritePet pet="ghost" animation="walk" size={size} label="Ghost walking on the Dock" />
      </div>
    );
  }

  return (
    <motion.div
      className="absolute bottom-[13.6%]"
      initial={{ left: "6%" }}
      animate={{ left: ["6%", "84%", "6%"] }}
      transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
    >
      <motion.div
        animate={{ scaleX: [1, 1, -1, -1, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear", times: [0, 0.48, 0.5, 0.98, 1] }}
      >
        <SpritePet pet="ghost" animation="walk" size={size} />
      </motion.div>
    </motion.div>
  );
}
