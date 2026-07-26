import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Heliox Solutions — AI That Gets Real Work Done",
    template: "%s — Heliox Solutions",
  },
  description:
    "Heliox Solutions is an applied AI studio. 40+ AI specialists building custom AI systems, automations, and assistants — trained on your data, private by design, live in weeks.",
  keywords: [
    "AI studio",
    "custom AI",
    "AI for business",
    "business automation",
    "AI consulting",
    "AI security",
  ],
  authors: [{ name: "Heliox Solutions" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable} ${instrumentSerif.variable} antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-ember/25"
        suppressHydrationWarning
      >
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
          <div className="noise pointer-events-none fixed inset-0 z-[60] opacity-[0.03]" aria-hidden="true" />
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
