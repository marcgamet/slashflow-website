"use client";
import { usePathname } from "next/navigation";

import Link from "next/link";

export default function Footer({
  industry,
}: {
  industry?: string;
} = {}) {
  const pathname = usePathname();

  const resourcesIndustry =
    industry ||
    (pathname?.startsWith("/supply-chain")
      ? "supply-chain"
      : pathname?.startsWith("/hospitality")
        ? "hospitality"
        : pathname?.startsWith("/healthcare")
          ? "healthcare"
          : "ai-adoption");

  const resourcesHref =
    resourcesIndustry === "ai-adoption"
      ? "/resources"
      : `/${resourcesIndustry}/resources`;

  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-intro">
          <img
            src="/slashflow-logo.png"
            alt="Slashflow"
            className="footer-logo"
          />
          <h3>AI adoption, step by step.</h3>
          <p>
            Specialised AI agents, business process automation
            and managed AI environments designed around your
            industry and operational needs.
          </p>
        </div>

        <div className="footer-columns">

          <div className="footer-column">
            <h4>Industries</h4>
            <Link href="/supply-chain">Supply Chain</Link>
            <Link href="/hospitality">Hospitality</Link>
            <Link href="/healthcare">Healthcare</Link>
          </div>

          <div className="footer-column">
            <h4>Supply Chain AI Agents</h4>
<Link href="/supply-chain/agents/procurement">Procurement Agent</Link>
<Link href="/supply-chain/agents/stockout-manager">Inventory Agent</Link>
<Link href="/supply-chain/agents/inbound-logistics">Inbound Logistics Agent</Link>
<Link href="/supply-chain/agents/outbound-logistics">Outbound Logistics Agent</Link>
<Link href="/supply-chain/agents/master-data">Master Data Agent</Link>
<Link href="/supply-chain/agents/customer">Customer Agent</Link>
<Link href="/supply-chain/agents/returns">Returns Agent</Link>
<Link href="/supply-chain/agents/planning">Planning Agent</Link>
</div>

          <div className="footer-column">
            <h4>AI Solutions & Services</h4>
            <Link href="/supply-chain/ai-department">AI Department</Link>
            <Link href="/supply-chain/multi-step-automation">Multi-step Automation</Link>
            <Link href="/supply-chain/custom-agents">Custom Agents</Link>
            <Link href="/supply-chain/private-ai-environment">Private AI Environment</Link>
            <Link href="/supply-chain/local-offline-ai">Local & Offline AI</Link>
            <Link href="/supply-chain/eu-ai-act-compliance">EU AI Act Compliance</Link>
            <Link href="/supply-chain/premium-support">Premium Service & Support</Link>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <a
              href="https://slash.co/about-slash"
              target="_blank"
              rel="noopener noreferrer"
            >
              About Slash
            </a>
            <Link href={resourcesHref}>Resources</Link>
            <Link href="/supply-chain/pricing">Pricing</Link>
            <button
              type="button"
              className="footer-demo-link"
              onClick={() => window.dispatchEvent(new Event("open-demo-modal"))}
            >
              Book a demo
            </button>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© 2026 Slash Digital Pte. Ltd.</span>
          <div className="footer-legal">
            <Link href="/legal/legal-notice" target="_blank" rel="noopener noreferrer">Legal Notice</Link>
              <Link href="/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>
            <Link href="/legal/terms-of-service" target="_blank" rel="noopener noreferrer">Terms of Use</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
