import {
  AppWindow,
  Heart,
  Palette,
  Unplug,
  WifiOff,
  Feather,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FEATURES = [
  {
    title: "Built for Mac",
    body: "A native macOS experience built with Swift.",
    icon: AppWindow,
    className: "lg:col-span-2",
  },
  {
    title: "Completely offline",
    body: "Your little companion doesn’t need an internet connection to live on your desktop.",
    icon: WifiOff,
    className: "",
  },
  {
    title: "Lightweight by design",
    body: "Designed to run quietly in the background.",
    icon: Feather,
    className: "",
  },
  {
    title: "No accounts",
    body: "Open LilPal and meet your new friend.",
    icon: Unplug,
    className: "",
  },
  {
    title: "Fully customizable",
    body: "Make your companion look and behave the way you want.",
    icon: Palette,
    className: "",
  },
  {
    title: "Yours forever",
    body: "One purchase with no recurring subscription.",
    icon: Heart,
    className: "lg:col-span-2",
  },
];

export function FeaturesBento() {
  return (
    <section id="features" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            Little pet. Little footprint.
          </h2>
          <p className="mt-4 text-lg text-muted">
            LilPal is designed to keep you company without getting in your way.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.03} className={feature.className}>
              <article className="flex h-full min-h-[188px] flex-col rounded-[24px] border-2 border-line bg-white p-4 md:min-h-[210px] md:p-5">
                <feature.icon className="text-orange" size={22} aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-bold md:text-2xl">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted md:text-base">{feature.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
