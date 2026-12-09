"use client";

export default function CTA({
  demo = true,
}: {
  demo?: boolean;
}) {
  return (
    <div className="actions">
      <button
        className="cta"
        onClick={() => alert("Early access registration coming soon.")}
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

      {demo && (
        <button
          className="secondary"
          onClick={() => alert("Demo booking coming soon.")}
        >
          Book a demo
        </button>
      )}
    </div>
  );
}
