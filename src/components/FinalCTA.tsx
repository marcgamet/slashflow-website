import CTA from "./CTA";

export default function FinalCTA() {
  return (
    <section className="section final-cta-section">
      <div className="container">
        <div className="final-cta-banner">
          <div className="final-cta-copy">
            <h2>Put your AI agents to work.</h2>
            <p>
              Give your team access to specialised AI agents
              that understand your operations, connect to your
              business systems and help you get more done.
            </p>
          </div>
          <CTA />
        </div>
      </div>
    </section>
  );
}
