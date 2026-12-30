import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Support",
};

export default function SupportPage() {
  return (
    <LegalPage title="Support">
      <p>
        LilPal lives on your Dock and in the menu bar. Use the menu bar item to
        show, hide, pause, resume, or open settings.
      </p>
      <p>
        LilPal requires macOS 14 Sonoma or later. Preferences stay on your Mac.
        There is no account to recover.
      </p>
      <p>
        LilPal is sold as a one-time purchase through Stripe Checkout. If a
        payment succeeds, Stripe sends a receipt to the email used at checkout.
        Keep that receipt if you need help with an order.
      </p>
    </LegalPage>
  );
}
