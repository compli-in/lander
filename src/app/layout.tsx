import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/** Only the production deploy may be indexed; branch and preview deploys (such as the concept subdomain) stay out of search. */
const INDEXABLE = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL("https://compli.in"),
  title: {
    default: "Compli · The agentic compliance platform for India",
    template: "%s | Compli",
  },
  description:
    "Compli builds a living knowledge graph of your company and puts AI agents to work on it: DPDP Act, CERT-In, ISO 27001 and SOC 2, with every answer traced to its proof. Built in India.",
  keywords: [
    "agentic compliance",
    "compliance knowledge graph",
    "AI compliance agents",
    "cloud compliance",
    "SOC 2 automation",
    "ISO 27001",
    "DPDP Act",
    "compliance scanning",
    "AWS security",
    "Azure compliance",
    "GCP compliance",
    "Kubernetes security",
    "CISO dashboard",
    "compliance posture",
    "India compliance",
    "CERT-In",
    "security automation",
    "cloud security posture management",
    "CSPM",
  ],
  authors: [{ name: "Compli" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Compli — The agentic compliance platform for India",
    description:
      "A knowledge graph of your company, with AI agents working on it. DPDP Act, CERT-In, ISO 27001 and SOC 2, every answer traced to its proof.",
    url: "https://compli.in",
    siteName: "Compli",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Compli — The agentic compliance platform for India",
    description:
      "A knowledge graph of your company, with AI agents working on it. DPDP Act, CERT-In, ISO 27001 and SOC 2, every answer traced to its proof.",
  },
  robots: INDEXABLE ? {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  } : { index: false, follow: false },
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
