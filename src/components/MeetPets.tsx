"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { SpritePet } from "@/components/SpritePet";
import { PETS, type PetAnimation, type PetId } from "@/lib/pets";

export function MeetPets() {
  return (
    <section id="pets" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-label">THE LITTLE CREW</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-6xl">
            Small pets. Big personalities.
          </h2>
          <p className="mt-4 text-lg text-muted">
            From sleepy cats to curious little robots, there’s a LilPal for everyone.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {PETS.map((pet, index) => (
            <Reveal key={pet.id} delay={index * 0.04}>
              <PetCard
                id={pet.id}
                name={pet.name}
                blurb={pet.blurb}
                habitat={pet.habitat}
                hover={pet.hover}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PetCard({
  id,
  name,
  blurb,
  habitat,
  hover,
}: {
  id: PetId;
  name: string;
  blurb: string;
  habitat: string;
  hover: PetAnimation;
}) {
  const [active, setActive] = useState(false);

  return (
    <article
      tabIndex={0}
      className="overflow-hidden rounded-[24px] border-2 border-line bg-white outline-none focus-visible:ring-2 focus-visible:ring-orange"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <div className="relative aspect-[2/1] overflow-hidden bg-sand">
        <SiteImage
          src={habitat}
          alt=""
          width={1400}
          height={700}
          lazy
          className="pixelated h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-2 flex justify-center">
          <SpritePet
            pet={id}
            animation={active ? hover : "idle"}
            size={72}
            label={`${name} pixel-art pet`}
          />
        </div>
      </div>
      <div className="px-4 py-4">
        <h3 className="font-display text-2xl font-bold">{name}</h3>
        <p className="mt-1 text-sm text-muted">{blurb}</p>
      </div>
    </article>
  );
}
