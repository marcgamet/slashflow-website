"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

export default function AnalyticsPageViews() {
  const pathname = usePathname();
  const previous = useRef("");

  useEffect(() => {
    let attempts = 0;

    function sendPageView() {
      const analytics = window as Window & {
        slashflowAnalyticsEnabled?: boolean;
        gtag?: (...args: unknown[]) => void;
      };

      if (!analytics.slashflowAnalyticsEnabled ||
          typeof analytics.gtag !== "function") {
        return false;
      }

      if (previous.current === pathname) return true;

      previous.current = pathname;

      trackEvent("page_view", {
        page_location: window.location.origin + pathname,
        page_title: document.title,
      });

      if (pathname.includes("/agents/")) {
        trackEvent("agent_view");
      } else if (pathname.endsWith("/pricing")) {
        trackEvent("pricing_view");
      } else if (pathname.endsWith("/integrations")) {
        trackEvent("integration_view");
      } else if (pathname.startsWith("/article/")) {
        trackEvent("article_view");
      } else if (
        /^\/supply-chain\/(ai-department|custom-agents|multi-step-automation|private-ai-environment|local-offline-ai|eu-ai-act-compliance|premium-support)$/.test(pathname)
      ) {
        trackEvent("service_view");
      }

      return true;
    }

    if (sendPageView()) return;

    const timer = window.setInterval(() => {
      attempts++;

      if (sendPageView() || attempts >= 100) {
        window.clearInterval(timer);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, [pathname]);

  return null;
}
