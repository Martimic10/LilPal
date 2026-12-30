import { Settings, X } from "lucide-react";
import { SiteImage } from "@/components/SiteImage";
import { SpritePet } from "@/components/SpritePet";
import { PETS } from "@/lib/pets";

const SWATCHES = ["#F59A3A", "#333338", "#EEEAE0", "#9BA0A8", "#DB9E61", "#9C6640"];

export function CustomizationPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`overflow-hidden rounded-[22px] border border-white/40 bg-[#f7f1e8] text-ink shadow-none ${
        compact ? "w-[250px]" : "w-full max-w-[340px]"
      }`}
    >
      <div className="flex items-center gap-2 px-3 pt-3">
        <SiteImage src="/icons/menubar.png" alt="" width={16} height={16} className="pixelated h-4 w-4" />
        <span className="text-sm font-extrabold">LilPal</span>
        <Settings size={14} className="ml-auto text-muted" aria-hidden="true" />
        <X size={14} className="text-muted" aria-hidden="true" />
      </div>
      <p className="flex items-center gap-1.5 px-3 pt-1 text-[11px] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-orange" />
        Exploring your Dock
      </p>

      <div className="mx-3 mt-2 overflow-hidden rounded-2xl border border-line">
        <div className="relative h-[108px]">
          <SiteImage
            src="/habitats/cat.webp"
            alt=""
            width={1400}
            height={700}
            className="pixelated h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-1 flex justify-center">
            <SpritePet pet="cat" animation="idle" size={compact ? 56 : 68} label="Mochi the cat" />
          </div>
        </div>
      </div>
      <p className="mt-2 text-center text-sm font-extrabold">Mochi</p>
      <p className="text-center text-[11px] text-muted">Curious</p>

      <div className="mx-3 mt-2 grid grid-cols-4 gap-1 rounded-xl bg-sand p-1 text-center text-[10px] font-bold">
        <span className="rounded-lg bg-white py-1">Look</span>
        <span className="py-1 text-muted">Mood</span>
        <span className="py-1 text-muted">Gear</span>
        <span className="py-1 text-muted">More</span>
      </div>

      <div className="px-3 py-3">
        <p className="text-[11px] font-extrabold">Pet name</p>
        <div className="mt-1 rounded-lg border border-line bg-white px-2 py-1 text-xs">Mochi</div>
        <p className="mt-2 text-[11px] font-extrabold">Species</p>
        <div className="mt-1 flex gap-1 overflow-hidden">
          {PETS.slice(0, compact ? 5 : 8).map((pet, index) => (
            <div
              key={pet.id}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                index === 0 ? "border-orange bg-white" : "border-line bg-sand"
              }`}
            >
              <SpritePet pet={pet.id} animation="idle" size={24} />
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] font-extrabold">Color</p>
        <div className="mt-1 flex gap-1.5">
          {SWATCHES.map((color, index) => (
            <span
              key={color}
              className={`h-5 w-5 rounded-full border ${index === 0 ? "border-orange" : "border-line"}`}
              style={{ background: color }}
            />
          ))}
        </div>
        {!compact ? (
          <>
            <p className="mt-2 text-[11px] font-extrabold">Size</p>
            <div className="mt-2 h-1.5 rounded-full bg-sand">
              <div className="h-1.5 w-2/3 rounded-full bg-orange" />
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
