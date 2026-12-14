"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CONSENT_KEY = "slashflow-analytics-consent";

export default function Analytics() {
  const [consent, setConsent] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const hostname = window.location.hostname;

    const allowed =
      process.env.NODE_ENV === "production" &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      process.env.NEXT_PUBLIC_VERCEL_ENV !== "preview";

    setEnabled(allowed);

    let cancelled = false;

    async function initialiseConsent() {
      let savedConsent: string | null = null;

      try {
        savedConsent = localStorage.getItem(CONSENT_KEY);
      } catch {}

      if (savedConsent === "accepted" ||
          savedConsent === "rejected") {
        if (!cancelled) {
          setConsent(savedConsent);
          setReady(true);
        }
        return;
      }

      if (!allowed) {
        if (!cancelled) {
          setConsent(null);
          setReady(true);
        }
        return;
      }

      try {
        const response = await fetch(
          "/api/analytics-region",
          { cache: "no-store" }
        );

        if (!response.ok) throw new Error("Region unavailable");

        const region = await response.json();

        if (!cancelled) {
          setConsent(
            region.requiresConsent === false
              ? "regional-allowed"
              : null
          );
        }
      } catch {
        if (!cancelled) setConsent(null);
      } finally {
        if (!cancelled) setReady(true);
      }
    }

    initialiseConsent();

    const openSettings = () => setConsent(null);

    window.addEventListener("open-cookie-settings", openSettings);

    return () => {
      cancelled = true;
      window.removeEventListener("open-cookie-settings", openSettings);
    };
  }, []);

  function updateConsent(value: string) {
    localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);

    if (value === "rejected") {
      Object.assign(window, {
        [`ga-disable-${GA_ID}`]: true,
      });

      document.cookie.split(";").forEach((cookie) => {
        const name = cookie.split("=")[0].trim();

        if (name === "_ga" || name.startsWith("_ga_")) {
          for (const domain of [
            "",
            window.location.hostname,
            "." + window.location.hostname,
          ]) {
            document.cookie =
              name + "=; Max-Age=0; path=/" +
              (domain ? "; domain=" + domain : "");
          }
        }
      });

      window.location.reload();
    }
  }

  if (!ready) return null;

  return (
    <>
      {enabled && GA_ID && (consent === "accepted" || consent === "regional-allowed") && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />

          <Script id="slashflow-ga" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window['ga-disable-${GA_ID}'] = false;
              gtag('js', new Date());
              gtag('config', '${GA_ID}', {
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
            `}
          </Script>
        </>
      )}

      {consent === null && (
        <div className="cookie-consent">
          <div className="cookie-consent-copy">
            <strong>Your privacy matters.</strong>
            <p>
              We use optional analytics cookies to understand how
              our website is used and improve your experience.
              You can accept or decline these cookies.
            </p>
          </div>

          <div className="cookie-consent-actions">
            <button onClick={() => updateConsent("rejected")}>
              Decline
            </button>
            <button onClick={() => updateConsent("accepted")}>
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
