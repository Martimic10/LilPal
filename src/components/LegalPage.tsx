import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <Nav />
      <main id="main" className="px-5 pb-16 pt-28 md:px-8 lg:py-16">
        <article className="mx-auto max-w-3xl">
          <h1 className="font-display text-5xl font-bold">{title}</h1>
          <div className="mt-6 space-y-4 text-lg leading-8 text-muted">{children}</div>
        </article>
      </main>
      <Footer />
    </>
  );
}
