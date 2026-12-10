"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const agents = {
  "Supply Chain": [
    "Inventory Stockout Agent",
    "Inventory Forecasting Agent",
    "Replenishment Agent",
    "Purchase Order Agent",
    "Supplier Coordination Agent",
    "Stock Transfer Agent",
    "Inventory Discrepancy Agent",
  ],
  Hospitality: [
    "Guest Experience",
    "Hotel Operations",
    "Revenue Management",
  ],
  Healthcare: [
    "Patient Administration",
    "Clinic Operations",
    "Billing & Insurance",
  ],
};

const services = [
  ["⌘", "Custom Business Automation"],
  ["◎", "Custom Agents"],
  ["▣", "Private AI environment"],
  ["▤", "Local & Offline AI"],
  ["◇", "EU AI Act compliance"],
  ["☆", "Premium Service & Support"],
];

type Industry = keyof typeof agents;

export default function Navigation() {
  const [industry, setIndustry] =
    useState<Industry>("Supply Chain");

  const [menu, setMenu] =
    useState<string | null>(null);

  const nav = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Scroll-aware navigation */
  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const nav = document.querySelector(".navigation");

      if (currentY < 60 || currentY < lastY - 5) {
        nav?.classList.remove("nav-hidden");
        lastY = currentY;
      } else if (currentY > lastY + 5) {
        nav?.classList.add("nav-hidden");
        lastY = currentY;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function close(e: MouseEvent) {
      if (!nav.current?.contains(e.target as Node)) {
        setMenu(null);
      }
    }

    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") { setMenu(null); setMobileOpen(false); }
    }

    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);

    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  function toggle(name: string) {
    setMenu(menu === name ? null : name);
  }

  return (
    <nav className={`navigation ${mobileOpen ? "mobile-open" : ""}`} ref={nav}>
      <div className="nav-inner">
        <Link href="/" className="brand-logo">
          <Image
            src="/slashflow-logo.png"
            alt="Slashflow"
            width={1080}
            height={330}
            className="brand-image"
          />
        </Link>

        <button
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setMenu(null);
          }}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

        <div
          className="nav-item"
          onMouseEnter={() => {
            if (window.matchMedia("(min-width: 769px) and (hover: hover)").matches)
              setMenu("industry");
          }}
          onMouseLeave={() => {
            if (window.matchMedia("(min-width: 769px) and (hover: hover)").matches)
              setMenu(null);
          }}
        >
          <button
            className="nav-button industry-button"
            onClick={() => toggle("industry")}
            aria-expanded={menu === "industry"}
          >
            {industry}<Chevron />
          </button>

          {menu === "industry" && (
            <div className="nav-dropdown industry-menu">
              {(Object.keys(agents) as Industry[]).map(item => (
                <button
                  className="nav-entry"
                  key={item}
                  onClick={() => {
                    setIndustry(item);
                    setMenu(null);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="nav-spacer" />

        <Link
          className="nav-button"
          href="/supply-chain"
          onClick={() => {
            setMenu(null);
            setMobileOpen(false);
          }}
        >
          Home
        </Link>


        <div
          className="nav-item"
          onMouseEnter={() => {
            if (window.matchMedia("(min-width: 769px) and (hover: hover)").matches)
              setMenu("agents");
          }}
          onMouseLeave={() => {
            if (window.matchMedia("(min-width: 769px) and (hover: hover)").matches)
              setMenu(null);
          }}
        >
          <button
            className="nav-button"
            onClick={() => toggle("agents")}
            aria-expanded={menu === "agents"}
          >
            Skilled Agents<Chevron />
          </button>

          {menu === "agents" && (
            <div className="nav-dropdown">
              <div className="eyebrow">
                {industry.toUpperCase()}
              </div>

              {agents[industry].map((agent) => (
                agent === "Inventory Stockout Agent" ? (
                  <Link
                    className="nav-entry"
                    key={agent}
                    href="/supply-chain/agents/stockout-manager"
                    onClick={() => { setMenu(null); setMobileOpen(false); }}
                  >
                    <img className="nav-agent-avatar" src="/stockout-agent.png" alt="" />
                    {agent}
                  </Link>
                ) : (
                  <div className="nav-entry" key={agent}>
                    <img className="nav-agent-avatar" src="/stockout-agent.png" alt="" />
                    {agent}
                  </div>
                )
              ))}
            </div>
          )}
        </div>

        <Link
          className="nav-button"
          href="/supply-chain/integrations"
          onClick={() => { setMenu(null); setMobileOpen(false); }}
        >
          Integrations
        </Link>

        <div
          className="nav-item"
          onMouseEnter={() => {
            if (window.matchMedia("(min-width: 769px) and (hover: hover)").matches)
              setMenu("explore");
          }}
          onMouseLeave={() => {
            if (window.matchMedia("(min-width: 769px) and (hover: hover)").matches)
              setMenu(null);
          }}
        >
          <button
            className="nav-button"
            onClick={() => toggle("explore")}
            aria-expanded={menu === "explore"}
          >
            Explore Further<Chevron />
          </button>

          {menu === "explore" && (
            <div className="nav-dropdown align-right">
              <div className="eyebrow">
                EXPAND YOUR CAPABILITIES
              </div>

              <div className="nav-entry department-entry">
                <span className="nav-icon">✳</span>
                <div>
                  AI Department
                  <div className="small accent">
                    From $3,000/m
                  </div>
                </div>
              </div>

              <div className="nav-divider" />

              {services.map(([icon, name]) => (
                <div className="nav-entry" key={name}>
                  <span className="nav-icon">{icon}</span>
                  {name}
                </div>
              ))}
            </div>
          )}
        </div>

        <Link
          className="nav-button"
          href="/supply-chain/pricing"
          onClick={() => { setMenu(null); setMobileOpen(false); }}
        >
          Pricing
        </Link>
      
        <button
          className="nav-button nav-demo-cta"
          onClick={() => {
            setMenu(null);
            setMobileOpen(false);
            alert("Demo booking coming soon.");
          }}
        >
          Book a demo
        </button>
      </div>
    </nav>
  );
}

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12">
      <path d="M2 4L6 8L10 4"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.4"
      />
    </svg>
  );
}
