import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";

const FEATURES = [
  "Custom pet names.",
  "Different pet species.",
  "Color variations.",
  "Adjustable sizes.",
  "Unique personalities.",
  "Accessories.",
];

export function CustomizationSection() {
  return (
    <section id="customization" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto w-full max-w-[320px] md:max-w-[360px]">
            <SiteImage
              src="/lilpal-dock-panel.png"
              alt="LilPal customization panel showing Leo the pokeball pet"
              width={764}
              height={1434}
              lazy
              className="h-auto w-full drop-shadow-[0_22px_36px_rgba(37,34,31,0.2)]"
            />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={0.06}>
          <p className="section-label">MAKE IT YOURS</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-6xl">
            Your pet. Your rules.
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            Give your companion a name, change its appearance, choose its
            personality, and make it uniquely yours.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-3 font-bold">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sand text-orange">
                  <Check size={14} aria-hidden="true" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
