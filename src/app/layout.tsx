import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { EcosystemProvider } from "@/components/providers/ecosystem-provider";
import { ConnectPromptProvider } from "@/components/providers/connect-prompt-provider";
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
  themeColor: "#000000",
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
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-transparent font-sans antialiased">
        <ThemeProvider forcedTheme="dark">
          <AuthProvider>
            <EcosystemProvider>
              <ConnectPromptProvider>
                <SiteGlassBackground />
                <div className="relative z-10 flex min-h-screen flex-col">
                  <Navbar />
                  <main className="min-w-0 flex-1 overflow-x-clip">
                    <PageTransition>{children}</PageTransition>
                  </main>
                  <Footer />
                </div>
              </ConnectPromptProvider>
            </EcosystemProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
