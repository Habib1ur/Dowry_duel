import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ThemeProviderWrapper } from "@/components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: "Dowry Duel – The Ultimate Wedding Demand Calculator 💍",
  description:
    "A humorous, satirical wedding demand calculator where bride and groom sides can create, compare, and negotiate fictional wedding gift demands. For entertainment only.",
  keywords: [
    "wedding calculator",
    "dowry satire",
    "wedding demands",
    "funny wedding",
    "wedding budget",
  ],
  authors: [{ name: "Dowry Duel Team" }],
  robots: "index, follow",
  openGraph: {
    title: "Dowry Duel – The Ultimate Wedding Demand Calculator",
    description:
      "Because equality means both sides can make ridiculous demands.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#19d3c5",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProviderWrapper>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              className: "toast-wedding",
              duration: 3000,
              style: {
                borderRadius: "12px",
                fontFamily: "Inter, sans-serif",
              },
            }}
          />
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
