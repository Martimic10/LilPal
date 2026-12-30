"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SiteImage } from "@/components/SiteImage";
import { SpritePet } from "@/components/SpritePet";

const MOCKUP_WIDTH = 1774;
const MOCKUP_HEIGHT = 887;

export function MacShowcase() {
  const reduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const [petSize, setPetSize] = useState(64);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const update = () => {
      setPetSize(Math.max(28, Math.min(76, Math.round(node.clientWidth * 0.068))));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative mx-auto mt-12 w-full max-w-[1080px] px-1 md:mt-14">
      <div ref={frameRef} className="relative mx-auto w-full">
        <SiteImage
          src="/mockup.png"
          alt="MacBook showing a macOS desktop and Dock"
          width={MOCKUP_WIDTH}
          height={MOCKUP_HEIGHT}
          priority
          className="h-auto w-full drop-shadow-[0_18px_28px_rgba(37,34,31,0.16)]"
        />

        <div
          className="pointer-events-none absolute overflow-hidden"
          style={{
            left: "14.994%",
            top: "5.637%",
            width: "70.011%",
            height: "82.413%",
          }}
        >
          <p className="sr-only">A LilPal dinosaur walking on the Mac Dock</p>
          <WalkingPet reduced={!!reduced} size={petSize} />
        </div>
      </div>
    </div>
  );
}

function WalkingPet({ reduced, size }: { reduced: boolean; size: number }) {
  if (reduced) {
    return (
      <div className="absolute bottom-[8.4%] left-[18%]">
        <SpritePet pet="dinosaur" animation="walk" size={size} label="Dinosaur walking on the Dock" />
      </div>
    );
  }

  return (
    <motion.div
      className="absolute bottom-[8.4%]"
      initial={{ left: "8%" }}
      animate={{ left: ["8%", "78%", "8%"] }}
      transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
    >
      <motion.div
        animate={{ scaleX: [1, 1, -1, -1, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear", times: [0, 0.48, 0.5, 0.98, 1] }}
      >
        <SpritePet pet="dinosaur" animation="walk" size={size} />
      </motion.div>
    </motion.div>
  );
}
