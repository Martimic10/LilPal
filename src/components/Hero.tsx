import { Apple } from "lucide-react";
import { MacShowcase } from "@/components/MacShowcase";
import { PurchaseButton } from "@/components/PurchaseButton";
import { MACOS_REQUIREMENT } from "@/lib/pets";

export function Hero() {
  return (
    <section id="top" className="px-5 pb-8 pt-24 md:px-8 md:pt-28 lg:pt-16">
      <div className="mx-auto max-w-[1200px] text-center">
        <p className="inline-flex rounded-full border border-line bg-sand px-4 py-1.5 text-sm font-extrabold text-muted">
          Made for macOS
        </p>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
          A little <span className="text-orange">life</span> for your Mac.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted md:text-xl">
          Meet your new desktop companion. Adopt an adorable little pet that
          lives on your Dock, keeps you company, and makes working on your Mac a
          little more fun.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PurchaseButton variant="aurora">Download for Mac</PurchaseButton>
          <a
            href="#pets"
            className="btn-press btn-shape inline-flex items-center justify-center border-2 border-line bg-white px-6 py-3 text-base font-extrabold"
          >
            Meet your new pals
          </a>
        </div>
        <p className="mt-4 text-sm font-extrabold text-ink">Pay once. Play forever.</p>
        <p className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-muted">
          <Apple size={16} aria-hidden="true" />
          Requires {MACOS_REQUIREMENT}
        </p>
        <MacShowcase />
      </div>
    </section>
  );
}
