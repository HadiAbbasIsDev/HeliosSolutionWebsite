import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";


export const metadata: Metadata = {
  title: "Heliox | Simple, Safe AI for Your Business",
  description: "Easy-to-use AI tools that save your team time, cut costs, and keep your information safe — no tech knowledge needed.",
  keywords: ["AI for business", "AI consulting", "business automation", "AI tools", "AI security"],
  authors: [{ name: "Heliox Technologies" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="antialiased"
      suppressHydrationWarning
    >
      <body
        className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/10"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1 flex flex-col mt-[4.5rem]">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
