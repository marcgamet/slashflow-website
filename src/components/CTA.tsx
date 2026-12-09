"use client";

export default function CTA({
  demo = true,
}: {
  demo?: boolean;
}) {
  return (
    <div className="actions">
      <button className="cta"
        onClick={() => alert("Early access registration coming soon.")}>
        Get early access <span>→</span>
      </button>
      {demo && (
        <button className="secondary"
          onClick={() => alert("Demo booking coming soon.")}>
          Book a demo
        </button>
      )}
    </div>
  );
}
