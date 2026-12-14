"use client";

import { usePathname } from "next/navigation";
import Analytics from "@/components/Analytics";
import Navigation from "@/components/Navigation";
import BookDemoModal from "@/components/BookDemoModal";
import EarlyAccessModal from "@/components/EarlyAccessModal";
import AgentInterviewModal from "@/components/AgentInterviewModal";

export default function WebsiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname === "/studio" || pathname.startsWith("/studio/")) {
    return <>{children}</>;
  }

  return (
    <>
      {!pathname.startsWith("/article/") && <Navigation />}
      <main>{children}</main>
      <BookDemoModal />
      <EarlyAccessModal />
      <AgentInterviewModal />
      <Analytics />
    </>
  );
}
