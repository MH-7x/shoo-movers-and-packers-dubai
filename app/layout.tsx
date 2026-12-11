import type { Metadata } from "next";
import localFont from "next/font/local";
import { GoogleTagManager } from "@next/third-parties/google";
import { JsonLd } from "@/components/ui/json-ld";
import { SITE_URL } from "@/lib/constants";
import { rootSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const googleSansFlex = localFont({
  src: [
    {
      path: "../public/fonts/GoogleSansFlex-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/GoogleSansFlex-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/GoogleSansFlex-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/GoogleSansFlex-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-google-sans-flex",
  display: "swap",
  // Metric-adjusted system fallback so the swap to Google Sans Flex barely shifts layout.
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: siteConfig.name, template: "%s | " + siteConfig.name },
  description:
    "SHOO Movers and Packers is a licensed, insured moving company in Dubai, offering house, villa, apartment, office and furniture moves, packing and storage across the UAE.",
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

const trackingEnabled = process.env.NODE_ENV === "production";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AE"
      className={`${googleSansFlex.variable} h-full antialiased`}
    >
      {trackingEnabled && <GoogleTagManager gtmId={siteConfig.gtmId} />}
      <body className="min-h-full flex flex-col font-sans">
        {trackingEnabled && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${siteConfig.gtmId}`}
              title="Google Tag Manager"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <JsonLd id="root-schema" data={rootSchema()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-secondary"
        >
          Skip to main content
        </a>

        {children}
      </body>
    </html>
  );
}
