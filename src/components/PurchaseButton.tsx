"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { AuroraDownloadButton } from "@/components/ui/microkit-aurora-download-button";
import { STRIPE_CHECKOUT_ENDPOINT } from "@/lib/checkout";

type PurchaseButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "aurora";
};

export function PurchaseButton({
  children,
  className = "",
  variant = "primary",
}: PurchaseButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const titleId = useId();

  const styles =
    variant === "primary"
      ? "bg-orange text-white hover:bg-[#e85c00]"
      : "border-2 border-line bg-white text-ink hover:border-orange";

  useEffect(() => {
    if (!error) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setError(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [error]);

  async function handleClick() {
    if (pending) return;
    setPending(true);
    setError(null);

    try {
      const response = await fetch(STRIPE_CHECKOUT_ENDPOINT, { method: "POST" });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Could not start checkout.");
      }

      window.location.assign(data.url);
    } catch (caught) {
      setPending(false);
      setError(
        caught instanceof Error
          ? caught.message
          : "Could not start checkout. Please try again.",
      );
    }
  }

  return (
    <>
      {variant === "aurora" ? (
        <AuroraDownloadButton
          onClick={handleClick}
          disabled={pending}
          data-checkout="stripe"
          className={className}
        >
          {pending ? "Redirecting…" : children}
        </AuroraDownloadButton>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          disabled={pending}
          data-checkout="stripe"
          className={`btn-press btn-shape inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-extrabold disabled:cursor-wait disabled:opacity-70 ${styles} ${className}`}
        >
          {pending ? "Redirecting…" : children}
        </button>
      )}

      {error ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#25221f]/40 p-4"
          role="presentation"
          onClick={() => setError(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="w-full max-w-md rounded-[28px] border-2 border-line bg-cream p-6 text-left"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="section-label">Checkout</p>
            <h2 id={titleId} className="mt-2 font-display text-3xl font-bold">
              Could not start payment
            </h2>
            <p className="mt-3 text-muted">{error}</p>
            <button
              type="button"
              className="btn-press btn-shape mt-6 bg-orange px-5 py-2.5 font-extrabold text-white"
              onClick={() => setError(null)}
            >
              Got it
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
