import { Suspense } from "react";
import type { Metadata } from "next";
import WebsiteShell from "@/components/WebsiteShell";
import "./globals.css";

export const metadata: Metadata = {
  robots: {
    index: process.env.NEXT_PUBLIC_SITE_ENV === "production",
    follow: process.env.NEXT_PUBLIC_SITE_ENV === "production",
  },

  title: "Slashflow | Your AI Department",
  description: "Give your business an AI department.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Suspense fallback={null}>
          <WebsiteShell>{children}</WebsiteShell>
        </Suspense>
      </body>
    </html>
  );
}
