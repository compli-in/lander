import type { Metadata } from "next";
import { DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";

const geist = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://compli.in"),
  title: {
    default: "compli.in · Security compliance, built in India",
    template: "%s | Compli",
  },
  description:
    "Our AI collects audit evidence from your tools. Our specialists help you fix gaps and write the policies your business needs. DPDP Act, CERT-In, RBI, SEBI CSCRF, ISO 27001, SOC 2, PCI DSS, GDPR and HIPAA.",
  keywords: [
    "agentic compliance",
    "compliance knowledge graph",
    "AI compliance agents",
    "cloud compliance",
    "SOC 2 automation",
    "ISO 27001",
    "DPDP Act",
    "DPDP compliance software",
    "CERT-In compliance",
    "RBI cyber security compliance",
    "SEBI CSCRF",
    "PCI DSS",
    "GDPR",
    "India compliance",
    "CERT-In",
    "compliance automation India",
  ],
  authors: [{ name: "Compli" }],
  openGraph: {
    title: "compli.in · Security compliance, built in India",
    description:
      "Our AI collects audit evidence from your tools. Our specialists help you fix gaps and write the policies your business needs. DPDP Act, CERT-In, RBI, SEBI CSCRF, ISO 27001, SOC 2, PCI DSS, GDPR and HIPAA.",
    url: "https://compli.in",
    siteName: "Compli",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "compli.in · Security compliance, built in India",
    description:
      "Our AI collects audit evidence from your tools. Our specialists help you fix gaps and write the policies your business needs. DPDP Act, CERT-In, RBI, SEBI CSCRF, ISO 27001, SOC 2, PCI DSS, GDPR and HIPAA.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Site ownership checks for search engine webmaster tools (Bing also reads public/BingSiteAuth.xml).
  verification: {
    other: { "msvalidate.01": "5CF2DD5D21889E988A4859B2DA5EACBE" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics measurementId={process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}
