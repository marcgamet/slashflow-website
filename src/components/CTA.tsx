"use client";

export default function CTA({
  demo = true,
  demoOnly = false,
  demoLabel = "Book a demo",
}: {
  demo?: boolean;
  demoOnly?: boolean;
  demoLabel?: string;
}) {
  return (
    <div className="actions">
      {!demoOnly && (
      <button
        className="cta"
        onClick={() => window.dispatchEvent(new Event("open-early-access-modal"))}
      >
        Get early access
        <span className="cta-arrow">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12H21M14 5L21 12L14 19" />
          </svg>
        </span>
      </button>

      )}
      {(demo || demoOnly) && (
        <button
          className="secondary"
          onClick={() => window.dispatchEvent(
              new Event(
                demoLabel === "Talk to an expert"
                  ? "open-expert-modal"
                  : "open-demo-modal"
              )
            )}
        >
          {demoLabel}
        </button>
      )}
    </div>
  );
}
