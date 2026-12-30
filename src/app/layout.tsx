import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lilpal.app"),
  title: {
    default: "LilPal — A little life for your Mac",
    template: "%s · LilPal",
  },
  description:
    "Adopt an adorable pixel-art pet that lives on your Mac Dock. LilPal is a native macOS companion. Pay once, play forever.",
  applicationName: "LilPal",
  keywords: [
    "LilPal",
    "macOS pet",
    "desktop companion",
    "pixel art",
    "Mac Dock",
  ],
  icons: {
    icon: "/icons/icon_256.png",
    apple: "/icons/icon_256.png",
  },
  openGraph: {
    title: "LilPal — A little life for your Mac",
    description:
      "Meet your new desktop companion. An adorable pixel-art pet that lives on your Dock. One-time purchase. No subscriptions.",
    type: "website",
    images: [
      {
        url: "/icons/icon_512.png",
        width: 512,
        height: 512,
        alt: "LilPal app icon",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "LilPal — A little life for your Mac",
    description:
      "An adorable pixel-art pet for your Mac Dock. Pay once. Play forever.",
    images: ["/icons/icon_512.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
