"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function HomeNavigation({
  articleMode = false,
}: {
  articleMode?: boolean;
} = {}) {
  const [open, setOpen] = useState(false);

  return (
    <nav className={`navigation home-navigation ${open ? "mobile-open" : ""}`}>
      <div className="nav-inner">
        <Link href="/" className="brand-logo">
          <Image
            src="/slashflow-logo.png"
            alt="Slashflow"
            width={1080}
            height={330}
            className="brand-image"
            loading="eager"
          />
        </Link>

        <button
          className="mobile-menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <div className="nav-spacer" />

        {articleMode ? (
          <Link
            href="/"
            className="nav-button"
            onClick={() => setOpen(false)}
          >
            Discover SlashFlow
          </Link>
        ) : (
          [
          ["Industries", "industries"],
          ["Our approach", "approach"],
          ["About us", "slash-company"]
        ].map(([label, id]) => (
          <a
            key={id}
            className="nav-button"
            href={`/#${id}`}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))
        )}

        
      </div>
    </nav>
  );
}
