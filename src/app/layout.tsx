import type { Metadata, Viewport } from "next";
import { Outfit, Tinos } from "next/font/google";

const tinos = Tinos({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-primary",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-secondary",
  display: "swap",
});
import { ThemeProvider } from "@/components/providers/theme-provider";
import { EcosystemProvider } from "@/components/providers/ecosystem-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SiteGlassBackground } from "@/components/layout/site-glass-background";
import { PageTransition } from "@/components/layout/page-transition";
import { BRAND_LOGO_ALT, BRAND_LOGO_SRC } from "@/lib/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NearFunHub - Where NEAR Comes Alive",
    template: "%s | NearFunHub",
  },
  description:
    "Edutainment, talent, and culture for the NEAR ecosystem. Discover projects, builders, creators, and community.",
  keywords: ["NEAR", "NearFunHub", "Web3", "edutainment", "creators", "culture"],
  openGraph: {
    title: "NearFunHub",
    description: "Where NEAR Comes Alive",
    type: "website",
    images: [{ url: BRAND_LOGO_SRC, alt: BRAND_LOGO_ALT }],
  },
};

export const viewport: Viewport = {
  themeColor: "#d4f0e4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${tinos.variable} ${outfit.variable} light`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider forcedTheme="light">
          <EcosystemProvider>
            <SiteGlassBackground />
            <div className="relative z-10 flex min-h-screen flex-col">
              <Navbar />
              <main className="min-w-0 flex-1 overflow-x-clip">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
            </div>
          </EcosystemProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
