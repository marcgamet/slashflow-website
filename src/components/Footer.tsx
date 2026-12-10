import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-intro">
          <img
            src="/slashflow-logo.png"
            alt="Slashflow"
            className="footer-logo"
          />
          <h3>Give your business an AI department.</h3>
          <p>
            Specialised AI agents, business process automation
            and managed AI environments designed around your
            industry and operational needs.
          </p>
        </div>

        <div className="footer-columns">

          <div className="footer-column">
            <h4>Industries</h4>
            <span>Supply Chain</span>
            <span>Hospitality</span>
            <span>Healthcare</span>
          </div>

          <div className="footer-column">
            <h4>Supply Chain AI Agents</h4>
<Link href="/supply-chain/agents/stockout-manager">Procurement Agent</Link>
<Link href="/supply-chain/agents/stockout-manager">Inventory Agent</Link>
<Link href="/supply-chain/agents/stockout-manager">Inbound Logistics Agent</Link>
<Link href="/supply-chain/agents/stockout-manager">Outbound Logistic Agent</Link>
<Link href="/supply-chain/agents/stockout-manager">Master Data Agent</Link>
<Link href="/supply-chain/agents/stockout-manager">Customer Agent</Link>
<Link href="/supply-chain/agents/stockout-manager">Returns Agent</Link>
<Link href="/supply-chain/agents/stockout-manager">Planning Agent</Link>
</div>

          <div className="footer-column">
            <h4>AI Solutions & Services</h4>
            <span>AI Department</span>
            <span>Custom Business Automation</span>
            <span>Custom AI Agents</span>
            <span>Private AI Environment</span>
            <span>Local & Offline AI</span>
            <span>EU AI Act Compliance</span>
            <span>Premium Service & Support</span>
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
            <Link href="/supply-chain/pricing">Pricing</Link>
            <span>Book a demo</span>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© 2026 Slash Digital Pte. Ltd.</span>
          <div className="footer-legal">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
