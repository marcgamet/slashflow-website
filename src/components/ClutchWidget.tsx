"use client";

import Script from "next/script";

export default function ClutchWidget() {
  return (
    <div className="trust-clutch-widget">
      <div
        className="clutch-widget"
        data-url="https://widget.clutch.co"
        data-widget-type="2"
        data-height="45"
        data-nofollow="false"
        data-expandifr="true"
        data-darkbg="darkbg"
        data-clutchcompany-id="1453791"
      />

      <Script
        src="https://widget.clutch.co/static/js/widget.js"
        strategy="afterInteractive"
        async
        onReady={() => {
          (window as any).CLUTCHCO?.Init?.();
        }}
      />
    </div>
  );
}
