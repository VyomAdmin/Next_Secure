import { SOCIAL_IMAGES } from "@/lib/seo";
import type { Metadata } from "next";
import "./globals.css";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";
import AnalyticsConsent from "@/components/ui/AnalyticsConsent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://valinztech.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ValinzTech | Enterprise Technology, Cybersecurity & AI Governance",
    template: "%s | ValinzTech",
  },
  description:
    "We help organizations engineer sovereign AI infrastructure, achieve DPDPA 2023 compliance, and implement institutional cybersecurity governance.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "ValinzTech",
    title: "ValinzTech | Enterprise Technology, Cybersecurity & AI Governance",
    description:
      "Technology governance, sovereign AI infrastructure, DPDPA readiness, and risk advisory support.",
    url: "/",
    images: SOCIAL_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    images: SOCIAL_IMAGES,
    title: "ValinzTech | Enterprise Technology, Cybersecurity & AI Governance",
    description:
      "Technology governance, sovereign AI infrastructure, DPDPA readiness, and risk advisory support.",
  },
  // favicon.ico, icon.svg and apple-icon.png come from the file conventions in src/app.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans pb-24 lg:pb-0">
        {children}
        <StickyMobileCTA />
        <AnalyticsConsent />
      </body>
    </html>
  );
}
