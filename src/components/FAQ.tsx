"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { MACOS_REQUIREMENT } from "@/lib/pets";

const FAQS = [
  {
    q: "What is LilPal?",
    a: "LilPal is a native macOS companion. A pixel-art pet lives along your Dock, walks, naps, and keeps you company while you work.",
  },
  {
    q: "Which Macs support LilPal?",
    a: `LilPal requires ${MACOS_REQUIREMENT}. It is built as a native Mac app. Apple Silicon is the primary target, and the project is set up so Intel builds remain practical.`,
  },
  {
    q: "Is LilPal a subscription?",
    a: "No. LilPal is a one-time purchase of $4.99. There are no subscriptions and no accounts.",
  },
  {
    q: "Can I customize my pet?",
    a: "Yes. You can name your pet, choose a species, pick a color variation, adjust size, select a personality, and add accessories such as hats, glasses, and neckwear.",
  },
  {
    q: "Does LilPal work offline?",
    a: "Yes. LilPal does not need an internet connection. Preferences are saved locally on your Mac.",
  },
  {
    q: "Will LilPal slow down my Mac?",
    a: "LilPal is designed to run quietly in the background. The overlay draws at up to 30 frames per second and pauses when the pet is hidden or the display sleeps. Performance depends on your Mac, so the fairest check is to try it on your own machine.",
  },
  {
    q: "Can I hide or pause my pet?",
    a: "Yes. Use the LilPal menu bar item to show, hide, pause, or resume your pet. You can also pause activity from settings, hide the pet when the Dock is hidden, and hide it during full screen.",
  },
  {
    q: "How do I install LilPal?",
    a: "After you get LilPal, open the app on your Mac. Look for your pet on the Dock and the LilPal icon in the menu bar. LilPal does not add a permanent Dock icon of its own.",
  },
  {
    q: "How do I receive updates?",
    a: "When a new version of LilPal is released, download the latest app and replace the previous copy. Your pet preferences stay on your Mac.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <section id="faqs" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            Little questions. Big answers.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-line rounded-[28px] border-2 border-line bg-white">
          {FAQS.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-xl font-bold md:px-6"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    {item.q}
                    <ChevronDown
                      className={`shrink-0 transition-transform ${expanded ? "rotate-180" : ""}`}
                      size={20}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-muted md:px-6">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
