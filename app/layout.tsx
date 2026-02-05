import "./globals.css";
import "lenis/dist/lenis.css";

import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { Newsreader, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import RouteTransitionShell from "@/components/motion/RouteTransitionShell";
import SmoothScrollProvider from "@/components/scroll/SmoothScrollProvider";
import CanvasOverlayGate from "@/components/three/CanvasOverlayGate";
import GrainOverlay from "@/components/ui/GrainOverlay";

const studioSans = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-studio-sans"
});

const editorialSerif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-editorial-serif"
});

export const metadata: Metadata = {
  title: {
    default: "c.studio — Custom software, built with taste",
    template: "%s — c.studio"
  },
  description:
    "Custom software solutions and consulting for teams that care about craft, performance, and clarity.",
  metadataBase: new URL("https://c.studio"),
  openGraph: {
    title: "c.studio",
    description:
      "Custom software solutions and consulting for teams that care about craft, performance, and clarity.",
    url: "https://c.studio",
    siteName: "c.studio",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${studioSans.variable} ${editorialSerif.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
        >
          <SmoothScrollProvider>
            <div className="bg-background text-foreground">
              <CanvasOverlayGate />
              <Header />
              <RouteTransitionShell>
                {children}
                <Footer />
              </RouteTransitionShell>
            </div>
          </SmoothScrollProvider>
          <GrainOverlay />
        </ThemeProvider>
      </body>
    </html>
  );
}
