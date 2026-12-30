import { Check } from "lucide-react";
import { FeatureMockup } from "@/components/FeatureMockup";
import { Reveal } from "@/components/Reveal";

const POINTS = [
  "Walks around your Dock.",
  "Plays and rests independently.",
  "Stays out of the way while you work.",
];

export function DockCompanion() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="section-label">ALWAYS BY YOUR SIDE</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-6xl">
            Your Dock just got a little cuter.
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            Watch your little companion wander across your Dock, take naps,
            explore, and keep you company throughout the day.
          </p>
          <ul className="mt-8 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 font-bold">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sand text-orange">
                  <Check size={14} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <FeatureMockup />
        </Reveal>
      </div>
    </section>
  );
}
