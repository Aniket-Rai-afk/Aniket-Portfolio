import type { Metadata } from "next";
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
  metadataBase: new URL("https://aniket-rai-portfolio.netlify.app"),
  title: "Aniket Rai — AI Security Engineer",
  description:
    "AI Security Engineer building AI agents that triage security alerts, and the guardrails that keep analysts in control. Previously a cybersecurity engineer working on VAPT, cloud security and SIEM.",
  keywords: [
    "AI Security Engineer",
    "Cybersecurity Engineer",
    "AI alert triage",
    "LLM evaluation",
    "Wazuh",
    "SIEM",
    "XDR",
    "Incident response",
    "Aniket Rai",
  ],
  openGraph: {
    title: "Aniket Rai — AI Security Engineer",
    description:
      "Building AI agents that triage security alerts, and the guardrails that keep analysts in control.",
    url: "https://aniket-rai-portfolio.netlify.app",
    type: "website",
    images: ["/assets/profile.png"],
  },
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
