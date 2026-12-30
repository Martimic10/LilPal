import { SiteImage } from "@/components/SiteImage";
import { SpritePet } from "@/components/SpritePet";

export function Footer() {
  return (
    <footer className="border-t border-line px-5 pb-8 pt-12 md:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <SiteImage
              src="/icons/icon_128.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-[12px]"
            />
            <span className="font-display text-2xl font-bold">LilPal</span>
          </a>
          <p className="mt-3 text-muted">A little life for your Mac.</p>
        </div>

        <nav className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm font-bold" aria-label="Footer">
          <a href="#features" className="hover:text-orange">Features</a>
          <a href="#pets" className="hover:text-orange">Meet the Pets</a>
          <a href="#faqs" className="hover:text-orange">FAQs</a>
          <a href="/support" className="hover:text-orange">Support</a>
          <a href="/privacy" className="hover:text-orange">Privacy Policy</a>
          <a href="/terms" className="hover:text-orange">Terms of Service</a>
        </nav>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1200px] items-center gap-3 text-sm text-muted">
        <SpritePet pet="cat" animation="sleep" size={36} label="Sleeping pixel cat" />
        <p>© 2026 LilPal. All rights reserved.</p>
      </div>
    </footer>
  );
}
