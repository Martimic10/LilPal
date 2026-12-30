import { Check } from "lucide-react";
import { PurchaseButton } from "@/components/PurchaseButton";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { SpritePet } from "@/components/SpritePet";
import { PRICE } from "@/lib/pets";

const INCLUDES = [
  "All eight pets.",
  "Available color variations.",
  "Pet customization.",
  "Available personalities.",
  "Accessories.",
  "Offline functionality.",
  "No subscriptions.",
];

export function Pricing() {
  return (
    <section id="pricing" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="text-center">
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            A little friend for the price of a coffee.
          </h2>
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-lg">
          <article className="rounded-[32px] border-2 border-line bg-white px-6 py-8 text-center md:px-10">
            <SiteImage
              src="/icons/icon_256.png"
              alt="LilPal app icon"
              width={88}
              height={88}
              className="mx-auto h-[88px] w-[88px] rounded-[22px]"
            />
            <div className="mt-4 flex items-end justify-center gap-1">
              <SpritePet pet="cat" animation="idle" size={52} />
              <SpritePet pet="corgi" animation="walk" size={52} />
              <SpritePet pet="duck" animation="happy" size={52} />
              <SpritePet pet="frog" animation="jump" size={52} />
              <SpritePet pet="ghost" animation="idle" size={52} />
            </div>
            <h3 className="mt-4 font-display text-4xl font-bold">LilPal</h3>
            <p className="mt-2 font-display text-6xl font-bold text-orange">{PRICE}</p>
            <p className="mt-1 font-bold text-muted">One-time purchase.</p>
            <ul className="mx-auto mt-6 max-w-xs space-y-2 text-left">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-center gap-2 font-bold">
                  <Check size={16} className="text-orange" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PurchaseButton className="w-full">Get LilPal</PurchaseButton>
            </div>
            <p className="mt-3 text-sm font-extrabold">Pay once. Play forever.</p>
            <p className="mt-1 text-sm font-bold text-muted">
              Secure checkout with Stripe.
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
