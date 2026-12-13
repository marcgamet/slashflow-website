"use client";

import HomeNavigation from "./HomeNavigation";
import { usePathname } from "next/navigation";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const agents = {
  "Supply Chain": [
    "Procurement Agent",
    "Inventory Agent",
    "Inbound Logistics Agent",
    "Outbound Logistic Agent",
    "Master Data Agent",
    "Customer Agent",
    "Returns Agent",
    "Planning Agent",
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


const agentNames: Record<string, [string, string]> = {
  "Procurement Agent": ["Parker", "Procurement"],
  "Inventory Agent": ["Iris", "Inventory"],
  "Inbound Logistics Agent": ["Ian", "Inbound Logistics"],
  "Outbound Logistic Agent": ["Owen", "Outbound Logistics"],
  "Master Data Agent": ["Maya", "Master Data"],
  "Customer Agent": ["Chloe", "Customer"],
  "Returns Agent": ["Rose", "Returns"],
  "Planning Agent": ["Paul", "Planning"],
};

const agentRoutes: Record<string, string> = {
  "Procurement Agent": "/supply-chain/agents/procurement",
  "Inventory Agent": "/supply-chain/agents/stockout-manager",
  "Inbound Logistics Agent": "/supply-chain/agents/inbound-logistics",
  "Outbound Logistic Agent": "/supply-chain/agents/outbound-logistics",
  "Outbound Logistics Agent": "/supply-chain/agents/outbound-logistics",
  "Planning Agent": "/supply-chain/agents/planning",
  "Customer Agent": "/supply-chain/agents/customer",
  "Returns Agent": "/supply-chain/agents/returns",
  "Master Data Agent": "/supply-chain/agents/master-data"
};

const agentPortraits: Record<string, string> = {
  "Procurement Agent": "/parker.png",
  "Inventory Agent": "/iris.png",
  "Inbound Logistics Agent": "/ian.png",
  "Outbound Logistic Agent": "/owen.png",
  "Outbound Logistics Agent": "/owen.png",
  "Planning Agent": "/paul.png",
  "Customer Agent": "/chloe.png",
  "Returns Agent": "/rose.png",
  "Master Data Agent": "/maya.png"
};

function AgentLabel({ agent }: { agent: string }) {
  const details = agentNames[agent];

  if (!details) return <span>{agent}</span>;

  return (
    <div className="nav-agent-label">
      <span className="nav-agent-name">
        Agent {details[0]}
      </span>
      <span className="nav-agent-domain">
        {details[1]}
      </span>
    </div>
  );
}

const services = [
  ["⌘", "Multi-step Automation", "/supply-chain/multi-step-automation"],
  ["◎", "Custom Agents", "/supply-chain/custom-agents"],
  ["▣", "Private AI environment", "/supply-chain/private-ai-environment"],
  ["▤", "Local & Offline AI", "/supply-chain/local-offline-ai"],
  ["◇", "EU AI Act compliance", "/supply-chain/eu-ai-act-compliance"],
  ["☆", "Premium Service & Support", "/supply-chain/premium-support"],
];

type Industry = keyof typeof agents;

export default function Navigation({
  articleIndustry,
}: {
  articleIndustry?: string;
} = {}) {
  const pathname = usePathname();

  if (pathname.startsWith("/legal")) {
    return (
      <div className="legal-page-navigation">
        <HomeNavigation />
      </div>
    );
  }

  const industrySlug =
    articleIndustry || pathname.split("/")[1];

  const industryMap: Record<string, Industry> = {
    "supply-chain": "Supply Chain",
    hospitality: "Hospitality",
    healthcare: "Healthcare",
  };

  const selectedIndustry = industryMap[industrySlug];

  if (
    pathname === "/" ||
    pathname === "/resources" ||
    articleIndustry === "ai-adoption"
  ) {
    return <HomeNavigation articleMode={articleIndustry === "ai-adoption"} />;
  }

  return (
    <IndustryNavigation
      key={selectedIndustry || "Supply Chain"}
      initialIndustry={selectedIndustry || "Supply Chain"}
    />
  );
}

function IndustryNavigation({
  initialIndustry,
}: {
  initialIndustry: Industry;
}) {
  const pathname = usePathname();
  const [industry, setIndustry] =
    useState<Industry>(initialIndustry);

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


  useEffect(() => {
    if (menu !== "agents") return;

    function positionDropdown() {
      const dropdown = nav.current?.querySelector<HTMLElement>(
        ".nav-dropdown:has(.nav-agent-avatar)"
      );

      if (!dropdown) return;

      dropdown.style.transform = "";
      dropdown.style.maxHeight = "";
      dropdown.style.overflowY = "";

      if (window.innerWidth <= 1100) return;

      const rect = dropdown.getBoundingClientRect();

      let offset = 0;

      if (rect.left < 16) {
        offset = 16 - rect.left;
      } else if (rect.right > window.innerWidth - 16) {
        offset = window.innerWidth - 16 - rect.right;
      }

      dropdown.style.transform = `translateX(${offset}px)`;

      const availableHeight = window.innerHeight - rect.top - 16;

      if (rect.height > availableHeight) {
        dropdown.style.maxHeight = `${Math.max(0, availableHeight)}px`;
        dropdown.style.overflowY = "auto";
      }
    }

    positionDropdown();

    window.addEventListener("resize", positionDropdown);

    return () =>
      window.removeEventListener("resize", positionDropdown);
  }, [menu]);

  function toggle(name: string) {
    setMenu(menu === name ? null : name);
  }

  return (
    <nav className={`navigation ${mobileOpen ? "mobile-open" : ""}`} ref={nav}>
      <div className="nav-inner">
        <Link href="/" className="brand-logo">
          <Image
            src="/slashflow-logo.png" loading="eager"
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
            if (window.matchMedia("(min-width: 1101px) and (hover: hover)").matches)
              setMenu("industry");
          }}
          onMouseLeave={() => {
            if (window.matchMedia("(min-width: 1101px) and (hover: hover)").matches)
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
                <Link
                  className="nav-entry"
                  key={item}
                  href={`/${item.toLowerCase().replace(/ /g, "-")}`}
                  onClick={() => {
                    setIndustry(item);
                    setMenu(null);
                    setMobileOpen(false);
                  }}
                >
                  {item}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="nav-spacer" />

        <Link
          className="nav-button"
          href={`/${industry.toLowerCase().replace(/ /g, "-")}`}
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
            if (window.matchMedia("(min-width: 1101px) and (hover: hover)").matches)
              setMenu("agents");
          }}
          onMouseLeave={() => {
            if (window.matchMedia("(min-width: 1101px) and (hover: hover)").matches)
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
                industry === "Supply Chain" ? (
                  <Link
                    className="nav-entry"
                    key={agent}
                    href={agentRoutes[agent] || "/supply-chain#supply-chain-agents"}
                    onClick={() => { setMenu(null); setMobileOpen(false); }}
                  >
                    <span className="nav-agent-face"><img className="nav-agent-avatar" src={agentPortraits[agent] || "/stockout-agent.png"} alt="" /></span>
                    <AgentLabel agent={agent} />
                  </Link>
                ) : (
                  <div className="nav-entry" key={agent}>
                    <span className="nav-agent-face"><img className="nav-agent-avatar" src="/stockout-agent.png" alt="" /></span>
                    <AgentLabel agent={agent} />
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
            if (window.matchMedia("(min-width: 1101px) and (hover: hover)").matches)
              setMenu("explore");
          }}
          onMouseLeave={() => {
            if (window.matchMedia("(min-width: 1101px) and (hover: hover)").matches)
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

              <Link
                href="/supply-chain/ai-department"
                className="nav-entry department-entry"
                onClick={() => { setMenu(null); setMobileOpen(false); }}
              >
                <span className="nav-icon">✳</span>
                <div>
                  AI Department
                  <div className="small accent">
                    From $3,000/m
                  </div>
                </div>
              </Link>

              <div className="nav-divider" />

              {services.map(([icon, name, href]) => (
                <Link
                  href={href}
                  className="nav-entry"
                  key={name}
                  onClick={() => {
                    setMenu(null);
                    setMobileOpen(false);
                  }}
                >
                  <span className="nav-icon">{icon}</span>
                  {name}
                </Link>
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
            window.dispatchEvent(new Event("open-demo-modal"));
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
