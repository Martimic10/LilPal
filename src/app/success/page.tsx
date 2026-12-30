import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { SiteImage } from "@/components/SiteImage";
import { SpritePet } from "@/components/SpritePet";
import { getStripe, isStripeConfigured } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Payment received",
};

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default function SuccessPage({ searchParams }: SuccessPageProps) {
  return (
    <main
      id="main"
      className="flex min-h-screen items-center px-5 py-16 md:px-8"
    >
      <Suspense
        fallback={
          <p className="mx-auto max-w-xl text-center text-lg text-muted">
            Confirming your payment…
          </p>
        }
      >
        <SuccessDetails searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SuccessDetails({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  const result = await getCheckoutResult(sessionId);

  return (
    <article className="mx-auto w-full max-w-xl rounded-[32px] border-2 border-line bg-white px-6 py-10 text-center md:px-10">
      <SiteImage
        src="/icons/icon_256.png"
        alt="LilPal app icon"
        width={88}
        height={88}
        className="mx-auto h-[88px] w-[88px] rounded-[22px]"
      />
      <div className="mt-4 flex justify-center">
        <SpritePet pet="corgi" animation="happy" size={72} />
      </div>
      <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
        {result.paid ? "You’re in. Welcome to LilPal." : "Payment not confirmed"}
      </h1>
      <p className="mt-4 text-lg leading-8 text-muted">{result.message}</p>
      {result.email ? (
        <p className="mt-3 font-bold">Receipt sent to {result.email}.</p>
      ) : null}
      <Link
        href="/"
        className="btn-press btn-shape mt-8 inline-flex items-center justify-center bg-orange px-6 py-3 font-extrabold text-white"
      >
        Back to LilPal
      </Link>
    </article>
  );
}

async function getCheckoutResult(sessionId?: string) {
  if (!sessionId) {
    return {
      paid: false,
      email: null as string | null,
      message: "This page needs a completed Stripe Checkout session.",
    };
  }

  if (!isStripeConfigured()) {
    return {
      paid: false,
      email: null,
      message: "Stripe is not configured on this server yet.",
    };
  }

  try {
    await io();
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    const paid = session.payment_status === "paid";
    const email =
      session.customer_details?.email ?? session.customer_email ?? null;

    return {
      paid,
      email,
      message: paid
        ? "Your one-time LilPal purchase is confirmed. The Mac app download is not published on this site yet, so keep your Stripe receipt for now."
        : "Stripe has not marked this checkout as paid. If you were charged, contact support with your receipt.",
    };
  } catch {
    return {
      paid: false,
      email: null,
      message: "We could not verify this checkout session.",
    };
  }
}
