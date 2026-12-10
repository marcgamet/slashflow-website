import type { Metadata } from "next";
import IntegrationCatalogue from "@/components/IntegrationCatalogue";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Supply Chain Integrations | Slashflow",
  description: "Explore integration possibilities for supply chain AI agents and your existing business systems.",
};

export default function IntegrationsPage() {
  return (
    <>
      <section className="section integrations-section">
        <div className="container">
          <div className="integrations-intro center">
            <div className="eyebrow">
              SUPPLY CHAIN · INTEGRATIONS
            </div>
            <h1>Works with the systems you already use.</h1>
            <p>
              Connect your AI agents to your existing business
              systems and bring your operational data together.
            </p>
          </div>

          <IntegrationCatalogue />

          <p className="integration-note center">
            Integration availability depends on your system
            configuration, API access and operational requirements.
            Contact us to confirm compatibility.
          </p>
        </div>
      </section>

      <section className="section final-cta-section">
        <div className="container">
          <div className="final-cta-banner">
            <div className="final-cta-copy">
              <h2>Can't find your system?</h2>
              <p>
                Our team can build custom integrations to connect
                your AI agents to your specific business systems.
              </p>
            </div>
            <CTA />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
