import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        LilPal is designed to work offline. The Mac app stores pet preferences
        locally on your computer and does not require an account.
      </p>
      <p>
        This website does not create user accounts or run a database. Payments
        are handled by Stripe Checkout. Card details are collected by Stripe and
        are not stored by LilPal. Stripe may receive the email address used for
        the receipt.
      </p>
      <p>
        If you have a privacy question, use the support page for the current
        contact path once sales are live.
      </p>
    </LegalPage>
  );
}
