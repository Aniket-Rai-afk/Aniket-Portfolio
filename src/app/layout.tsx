import type { Metadata, Viewport } from "next";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Aniket Rai — AI Security Engineer",
    template: "%s — Aniket Rai",
  },
  description:
    "Aniket Rai is an AI Security Engineer in Noida, India. He builds AI agents that triage security alerts and the guardrails that keep analysts in control. Previously a cybersecurity engineer: SIEM, VAPT, cloud security and incident response.",
  keywords: [
    "Aniket Rai",
    "AI Security Engineer",
    "AI security",
    "LLM security",
    "prompt injection",
    "AI alert triage",
    "Cybersecurity Engineer",
    "Wazuh",
    "SIEM",
    "XDR",
    "incident response",
    "Noida",
  ],
  authors: [{ name: "Aniket Rai", url: SITE_URL }],
  creator: "Aniket Rai",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Aniket Rai",
    title: "Aniket Rai — AI Security Engineer",
    description: "Building AI agents that triage security alerts, and the guardrails that keep analysts in control.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Aniket Rai, AI Security Engineer" }],
    firstName: "Aniket",
    lastName: "Rai",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aniket Rai — AI Security Engineer",
    description: "Building AI agents that triage security alerts, and the guardrails that keep analysts in control.",
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1222",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} scroll-smooth`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
