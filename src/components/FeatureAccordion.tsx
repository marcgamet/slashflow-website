"use client";

import { useState } from "react";

export default function FeatureAccordion({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`feature-accordion ${open ? "is-open" : ""}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{title}</span>
        <span className="accordion-icon">
          {open ? "−" : "+"}
        </span>
      </button>
      <div className="accordion-content" aria-hidden={!open}>
        <div>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}
