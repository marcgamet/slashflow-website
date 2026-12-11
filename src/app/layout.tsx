import AgentInterviewModal from "@/components/AgentInterviewModal";
import EarlyAccessModal from "@/components/EarlyAccessModal";
import BookDemoModal from "@/components/BookDemoModal";
import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import "./globals.css";

export const metadata: Metadata = {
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
        <Navigation />
        <main>{children}</main>
        <BookDemoModal />
      <EarlyAccessModal />
      <AgentInterviewModal />
      </body>
    </html>
  );
}
