import { AppWindow, CreditCard, Unplug, WifiOff } from "lucide-react";

const BENEFITS = [
  { icon: AppWindow, label: "Native macOS app" },
  { icon: CreditCard, label: "One-time purchase" },
  { icon: WifiOff, label: "Works completely offline" },
  { icon: Unplug, label: "No subscriptions" },
];

export function BenefitsStrip() {
  return (
    <section className="border-y border-line px-5 py-6 md:px-8">
      <ul className="mx-auto flex max-w-[1200px] flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        {BENEFITS.map((benefit, index) => (
          <li
            key={benefit.label}
            className={`flex items-center justify-center gap-2 text-sm font-extrabold md:text-base ${
              index > 0 ? "sm:border-l sm:border-line sm:pl-6" : ""
            }`}
          >
            <benefit.icon size={18} className="text-orange" aria-hidden="true" />
            {benefit.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
