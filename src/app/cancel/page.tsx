import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { SpritePet } from "@/components/SpritePet";

export const metadata: Metadata = {
  title: "Checkout canceled",
};

export default function CancelPage() {
  return (
    <>
      <Nav />
      <main id="main" className="px-5 pb-16 pt-28 md:px-8 lg:py-16">
        <article className="mx-auto max-w-xl rounded-[32px] border-2 border-line bg-white px-6 py-10 text-center md:px-10">
          <div className="flex justify-center">
            <SpritePet pet="cat" animation="idle" size={80} />
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">
            Checkout canceled
          </h1>
          <p className="mt-4 text-lg leading-8 text-muted">
            No payment was taken. Your LilPal is still waiting whenever you are
            ready.
          </p>
          <Link
            href="/#pricing"
            className="btn-press btn-shape mt-8 inline-flex items-center justify-center bg-orange px-6 py-3 font-extrabold text-white"
          >
            Back to pricing
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
