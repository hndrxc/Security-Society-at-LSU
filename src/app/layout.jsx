import { IBM_Plex_Mono, Oxanium } from "next/font/google";
import "./globals.css";
import "./mobile.css";
import { Analytics } from "@vercel/analytics/next";
import RonProvider from "@/components/ron/RonProvider";
import IntroGate from "@/components/intro/IntroGate";
import { introBootstrap } from "@/components/intro/storage";

// Design card: IBM Plex Mono for headlines, Oxanium for body copy, labels and controls.
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Security Society at LSU",
  description: "SSL is the best club",
};

export const viewport = {
  themeColor: "#00121B",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks a first visit to "/" as pending before first paint, so the
            finished page never flashes before the intro. */}
        <script dangerouslySetInnerHTML={{ __html: introBootstrap }} />
      </head>
      <body
        className={`${plexMono.variable} ${oxanium.variable} antialiased`}
      >
        {/* Skip to main content link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-black focus:outline-none"
        >
          Skip to main content
        </a>
        <RonProvider>{children}</RonProvider>
        <IntroGate />
        <Analytics />
      </body>
    </html>
  );
}
