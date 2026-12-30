import { Reveal } from "@/components/Reveal";
import { SpritePet } from "@/components/SpritePet";
import { PERSONALITIES } from "@/lib/pets";

export function Personalities() {
  return (
    <section className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="section-label">MORE THAN JUST PIXELS</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-6xl">
            Every little pal is different.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Choose a personality that matches your vibe. Whether you’re working,
            studying, or relaxing, your LilPal has a little life of its own.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {PERSONALITIES.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <article
                className="flex h-full min-h-[188px] flex-col items-center justify-center rounded-[24px] border-2 border-line px-4 py-7 text-center md:min-h-[210px]"
                style={{ background: item.accent }}
              >
                <SpritePet
                  pet={item.pet}
                  animation={item.animation}
                  size={88}
                  label={`${item.name} pet reaction`}
                />
                <h3 className="mt-4 font-display text-2xl font-bold">{item.name}</h3>
                <p className="mt-1 text-sm text-muted">{item.blurb}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
