import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/providers/theme-provider";
import { Toaster } from "@/components/ui/toast";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Doconomic",
    template: "%s | Doconomic",
  },
  description: "AI-powered document intelligence platform. Edit, summarize, and chat with your documents.",
  keywords: ["PDF editor", "AI documents", "OCR", "document chat", "AI summarization"],
  authors: [{ name: "Doconomic" }],
  creator: "Doconomic",
  metadataBase: new URL("https://doconomic.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://doconomic.com",
    title: "Doconomic",
    description: "AI-powered document intelligence platform.",
    siteName: "Doconomic",
  },
  twitter: {
    card: "summary_large_image",
    title: "Doconomic",
    description: "AI-powered document intelligence platform.",
    creator: "@doconomic",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0F1C" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
