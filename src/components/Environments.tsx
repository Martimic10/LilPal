"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { SpritePet } from "@/components/SpritePet";
import { PETS } from "@/lib/pets";

export function Environments() {
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function go(next: number) {
    const clamped = Math.max(0, Math.min(PETS.length - 1, next));
    setIndex(clamped);
    const node = scroller.current;
    if (!node) return;
    const card = node.children[clamped] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-label">LITTLE WORLDS</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-6xl">
            A tiny world of their own.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Every pet comes with a charming pixel-art environment designed just for them.
          </p>
        </Reveal>

        <div className="relative mt-12">
          <div
            ref={scroller}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            onScroll={(event) => {
              const node = event.currentTarget;
              const card = node.children[0] as HTMLElement | undefined;
              if (!card) return;
              const width = card.getBoundingClientRect().width + 20;
              setIndex(Math.round(node.scrollLeft / width));
            }}
          >
            {PETS.map((pet) => (
              <figure
                key={pet.id}
                className="relative w-[86%] shrink-0 snap-center overflow-hidden rounded-[28px] border-2 border-line bg-sand sm:w-[70%] lg:w-[62%]"
              >
                <SiteImage
                  src={pet.habitat}
                  alt={pet.habitatTitle}
                  width={1400}
                  height={700}
                  lazy
                  className="pixelated h-auto w-full"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-cream/95 px-3 py-1 text-sm font-extrabold">
                  {pet.habitatTitle}
                </figcaption>
                <div className="absolute inset-x-0 bottom-[18%] flex justify-center">
                  <SpritePet pet={pet.id} animation="walk" size={88} label={`${pet.name} in ${pet.habitatTitle}`} />
                </div>
              </figure>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <button
              type="button"
              className="btn-shape inline-flex h-11 w-11 items-center justify-center border-2 border-line bg-white"
              aria-label="Previous environment"
              onClick={() => go(index - 1)}
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex flex-1 items-center gap-2" aria-hidden="true">
              {PETS.map((pet, petIndex) => (
                <span
                  key={pet.id}
                  className={`h-2 flex-1 rounded-full ${petIndex <= index ? "bg-orange" : "bg-line"}`}
                />
              ))}
            </div>
            <p className="sr-only">
              Environment {index + 1} of {PETS.length}
            </p>
            <button
              type="button"
              className="btn-shape inline-flex h-11 w-11 items-center justify-center border-2 border-line bg-white"
              aria-label="Next environment"
              onClick={() => go(index + 1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
