import "@/styles/globals.css";

import { displayName, origins } from "@repo/identity";
import { Toaster } from "@repo/ui/components/sonner";
import { cn } from "@repo/ui/lib/utils";
import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Manrope } from "next/font/google";
import { Suspense } from "react";

import { CopyrightYear } from "@/components/copyright-year";
import { GithubIcon } from "@/components/github-icon";
import { Providers } from "@/components/providers";
import {
  APP_DESCRIPTION,
  APP_DESCRIPTION_SHORT,
  APP_KEYWORDS,
  APP_REPO_URL,
  APP_TITLE,
} from "@/lib/constants";
import { THEME_COLORS } from "@/lib/theme-colors";

const geistMono = Geist_Mono({
  adjustFontFallback: false,
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const inter = Inter({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-inter",
});

const manrope = Manrope({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const viewport: Viewport = {
  themeColor: [
    { color: THEME_COLORS.light, media: "(prefers-color-scheme: light)" },
    { color: THEME_COLORS.dark, media: "(prefers-color-scheme: dark)" },
  ],
};

export const metadata: Metadata = {
  authors: [{ name: displayName }],
  creator: displayName,
  description: APP_DESCRIPTION,
  keywords: APP_KEYWORDS,
  metadataBase: new URL(origins.web),
  openGraph: {
    description: APP_DESCRIPTION_SHORT,
    locale: "en_US",
    siteName: displayName,
    title: APP_TITLE,
    type: "website",
  },
  robots: {
    follow: true,
    googleBot: {
      follow: true,
      index: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
    index: true,
  },
  title: {
    default: APP_TITLE,
    template: `%s · ${displayName}`,
  },
  twitter: {
    card: "summary_large_image",
    description: APP_DESCRIPTION_SHORT,
    title: APP_TITLE,
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html className="antialiased" lang="en" suppressHydrationWarning>
      <body
        className={cn(
          geistMono.variable,
          inter.variable,
          manrope.variable,
          "flex min-h-dvh flex-col bg-background font-sans text-foreground selection:bg-accent selection:text-accent-foreground",
        )}
      >
        <a
          className="sr-only px-4 py-2 text-sm font-medium focus-visible:not-sr-only focus-visible:fixed focus-visible:top-2 focus-visible:left-2 focus-visible:z-50 focus-visible:rounded-md focus-visible:bg-background focus-visible:text-foreground focus-visible:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          href="#main"
        >
          Skip to content
        </a>
        <Providers>
          <div className="isolate flex flex-1 flex-col">{children}</div>
          <footer className="border-t border-border px-4 py-6 text-sm text-muted-foreground sm:px-6 lg:px-8 xl:px-12">
            <div className="mx-auto flex w-full max-w-450 items-center justify-between gap-3">
              <span>
                ©{" "}
                <Suspense fallback={<span className="invisible">0000</span>}>
                  <CopyrightYear />
                </Suspense>{" "}
                Collabtime · MIT licensed
              </span>
              <a
                aria-label="View on GitHub"
                className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                href={APP_REPO_URL}
                rel="noreferrer"
                target="_blank"
              >
                <GithubIcon />
                <span className="max-sm:hidden">GitHub</span>
              </a>
            </div>
          </footer>
          <Toaster
            position="bottom-right"
            toastOptions={{
              classNames: {
                actionButton: "bg-primary text-primary-foreground hover:bg-primary/90",
                cancelButton: "text-muted-foreground hover:bg-accent",
                closeButton: "text-muted-foreground hover:text-foreground",
                description: "text-sm text-muted-foreground",
                error: "border border-destructive/50 bg-popover text-popover-foreground shadow-lg",
                info: "border border-info/40 bg-popover text-popover-foreground shadow-lg",
                success: "border border-success/40 bg-popover text-popover-foreground shadow-lg",
                title: "font-semibold",
                toast: "border border-border bg-popover text-popover-foreground shadow-lg",
                warning: "border border-warning/50 bg-popover text-popover-foreground shadow-lg",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
