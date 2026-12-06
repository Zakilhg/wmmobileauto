import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { BUSINESS_NAME, SITE_URL } from "@/lib/config";
import { ThemeProvider } from "@/components/ThemeProvider";

const barlow = Barlow({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${BUSINESS_NAME} | Mobile Mechanic & Window Tint`,
    template: `%s | ${BUSINESS_NAME}`,
  },
  description:
    "Mobile mechanic services and window tinting in Northern Virginia with fast response. We come to you - call, text, or request a quote.",
  metadataBase: new URL(SITE_URL),
  keywords: [
    "mobile mechanic",
    "window tint",
    "auto repair",
    "Northern Virginia",
    "Fairfax",
    "Arlington",
    "Alexandria",
    "car repair near me",
    "mobile auto repair",
  ],
  openGraph: {
    title: `${BUSINESS_NAME} | We Come To You`,
    description:
      "Fast mobile mechanic services and window tinting in Northern Virginia. Call or text for a quick quote.",
    url: SITE_URL,
    siteName: BUSINESS_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: BUSINESS_NAME,
    description: "Mobile mechanic & window tint services in Northern Virginia. We come to you.",
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${barlow.variable} ${barlowCondensed.variable} ${mono.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
