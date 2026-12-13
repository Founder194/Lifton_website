import type { Metadata, Viewport } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import { SITE } from "@/lib/config";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

// Homepage title: "LiftON Gym" matches the App Store name and the brand searches seen in Search Console.
const HOME_TITLE = "LiftON Gym: Your Gym Coach & Workout Planner";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: HOME_TITLE, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: HOME_TITLE,
    description: SITE.description,
    url: SITE.url,
  },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: SITE.description },
  // Smart banner on iPhone Safari
  other: { "apple-itunes-app": `app-id=${SITE.appStoreId}` },
};

export const viewport: Viewport = { themeColor: "#05070d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${inter.variable} ${display.variable}`}>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
