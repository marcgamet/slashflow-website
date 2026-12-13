import CTA from "./CTA";

export default function FinalCTA({
  title = "Put your AI agents to work.",
  description = "Give your team access to specialised AI agents that understand your operations, connect to your business systems and help you get more done.",
  demoOnly = false,
  demoLabel = "Book a demo",
}: {
  title?: string;
  description?: string;
  demoOnly?: boolean;
  demoLabel?: string;
}) {
  return (
    <section className="section final-cta-section">
      <div className="container">
        <div className="final-cta-banner">
          <div className="final-cta-copy">
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <CTA demoOnly={demoOnly} demoLabel={demoLabel} />
        </div>
      </div>
    </section>
  );
}
