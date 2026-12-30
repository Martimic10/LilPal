"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PurchaseButton } from "@/components/PurchaseButton";
import { SiteImage } from "@/components/SiteImage";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#pets", label: "Meet the Pets" },
  { href: "#customization", label: "Customization" },
  { href: "#faqs", label: "FAQs" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="z-50 bg-cream max-lg:fixed max-lg:inset-x-0 max-lg:top-0 lg:sticky lg:top-0">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <SiteImage
            src="/icons/icon_128.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-[12px]"
            priority
          />
          <span className="font-display text-2xl font-bold tracking-tight">
            LilPal
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-bold text-ink/80 transition-colors hover:text-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <PurchaseButton className="px-5 py-2.5 text-sm">
            Get LilPal — $4.99
          </PurchaseButton>
        </div>

        <button
          type="button"
          className="btn-shape inline-flex h-11 w-11 items-center justify-center border border-line bg-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-line bg-cream px-5 py-4 lg:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-2xl px-2 py-2 text-lg font-bold"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <PurchaseButton className="mt-2 w-full">
              Get LilPal — $4.99
            </PurchaseButton>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
