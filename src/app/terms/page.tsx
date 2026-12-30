import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        LilPal is a native macOS application sold as a one-time purchase. There
        are no subscriptions.
      </p>
      <p>
        Purchases are processed by Stripe Checkout. LilPal does not store card
        numbers. After payment, Stripe emails a receipt to the address used at
        checkout.
      </p>
      <p>
        LilPal requires macOS 14 Sonoma or later. The app is provided as a
        desktop companion and does not modify system files or the Dock itself.
      </p>
    </LegalPage>
  );
}
