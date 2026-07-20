import type { Metadata, Viewport } from "next";
import { Inter, Roboto } from "next/font/google";

import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { APP_NAME } from "@/constants";
import { BRAND_ASSETS } from "@/constants/brand-assets";
import { env } from "@/lib/env";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#EE560B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} | Top-Notch Taxi Service in North India`,
    template: `%s | ${APP_NAME}`,
  },
  description:
    "Book premium taxis across North India with TripMate Travels. Transparent fares, verified drivers, and 24/7 support.",
  metadataBase: new URL(env.appUrl),
  applicationName: APP_NAME,
  icons: {
    icon: [
      { url: BRAND_ASSETS.favicon, type: "image/png" },
      { url: BRAND_ASSETS.icon192, sizes: "192x192", type: "image/png" },
      { url: BRAND_ASSETS.icon512, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: BRAND_ASSETS.appleTouchIcon, sizes: "180x180", type: "image/png" }],
    shortcut: BRAND_ASSETS.favicon,
  },
  manifest: BRAND_ASSETS.manifest,
  openGraph: {
    siteName: APP_NAME,
    type: "website",
    locale: "en_IN",
    title: `${APP_NAME} | Top-Notch Taxi Service in North India`,
    description:
      "Premium chauffeur-driven taxi service across North India. Airport transfers, outstation trips, and tour packages.",
    images: [
      {
        url: BRAND_ASSETS.ogImage,
        width: 1200,
        height: 630,
        alt: `${APP_NAME} logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} | Top-Notch Taxi Service in North India`,
    description:
      "Premium chauffeur-driven taxi service across North India. Airport transfers, outstation trips, and tour packages.",
    images: [BRAND_ASSETS.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${roboto.variable} antialiased`}>
        <OrganizationJsonLd />
        <a
          href="#main-content"
          className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:h-auto focus:w-auto focus:items-center focus:rounded-[14px] focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-large"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
