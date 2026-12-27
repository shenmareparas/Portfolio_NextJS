import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { NavigationProvider } from "@/components/providers/navigation-provider";
import { KeyboardProvider } from "@/components/providers/keyboard-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ClientLayout } from "@/components/layout/client-layout";
import { Toaster } from "@/components/ui/toaster";
import { Preloader } from "@/components/ui/preloader";
import { siteConfig } from "@/data/config";
import { projects } from "@/data/projects";
import { PortraitLock } from "@/components/ui/portrait-lock";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.metadata.title,
  description: siteConfig.metadata.description,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    ...siteConfig.metadata.openGraph,
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    ...siteConfig.metadata.twitter,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  applicationName: "Paras Shenmare Portfolio",
  authors: [{ name: "Paras Shenmare", url: siteConfig.url }],
  generator: "Next.js",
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
  verification: {
    google: "BL8qYWOaDd-2ODnXJxJU1Zr0LjTdtjPBvde1lJnhje0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const featured = projects.filter((p) => p.featured);
  const featuredProjects = (
    featured.length > 0 ? featured : projects.slice(0, 3)
  )
    .slice(0, 3)
    .map(({ slug, title }) => ({ slug, title }));

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var n=navigator,d=n.userAgentData,m=false;if(d&&d.platform){m=/^mac/i.test(d.platform);}else{var u=n.userAgent||'',p=n.platform||'';m=(/Mac/i.test(p)||/Macintosh|Mac OS X/i.test(u))&&!/iPhone|iPad|iPod/i.test(p)&&!/iPhone|iPad|iPod/i.test(u)&&!(p==='MacIntel'&&n.maxTouchPoints>1);}if(m)document.documentElement.dataset.os='mac';}catch(e){}})();",
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased min-h-svh flex flex-col"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <NavigationProvider>
                <SmoothScrollProvider>
                  <KeyboardProvider>
                    <Preloader />
                    <ClientLayout
                      featuredProjects={featuredProjects}
                      projectCount={projects.length}
                    >
                      {children}
                    </ClientLayout>
                    <Toaster />
                  </KeyboardProvider>
                </SmoothScrollProvider>
              </NavigationProvider>
            </MotionConfig>
          </LazyMotion>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
        <PortraitLock />
      </body>
    </html>
  );
}
