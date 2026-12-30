import { PurchaseButton } from "@/components/PurchaseButton";
import { Reveal } from "@/components/Reveal";
import { SpritePet } from "@/components/SpritePet";

export function FinalCTA() {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <Reveal className="mx-auto max-w-[1200px] rounded-[36px] border-2 border-[#f0c7a4] bg-peach px-6 py-12 text-center md:px-12">
        <div className="flex flex-wrap items-end justify-center gap-1">
          <SpritePet pet="frog" animation="jump" size={64} />
          <SpritePet pet="corgi" animation="happy" size={72} />
          <SpritePet pet="cat" animation="idle" size={80} />
          <SpritePet pet="duck" animation="walk" size={68} />
          <SpritePet pet="penguin" animation="dance" size={68} />
          <SpritePet pet="robot" animation="idle" size={64} />
        </div>
        <h2 className="mt-6 font-display text-4xl font-bold md:text-6xl">
          Your Mac looks a little lonely.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink/80">
          Bring a little happiness to your desktop. Your new best friend is waiting.
        </p>
        <div className="mt-8">
          <PurchaseButton>Adopt your LilPal — $4.99</PurchaseButton>
        </div>
        <p className="mt-4 text-sm font-extrabold">
          No subscriptions. Just a little companionship.
        </p>
      </Reveal>
    </section>
  );
}
