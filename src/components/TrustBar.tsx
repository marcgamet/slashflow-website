import ClutchWidget from "@/components/ClutchWidget";

const clients = [
  { name: "HSBC", logo: "/hsbc.png" },
  { name: "AXA", logo: "/axa.png" },
  { name: "Accor", logo: "/accor.png" },
  { name: "World Food Programme", logo: "/wfp.png" },
  { name: "Lloyd's Register", logo: "/lr.png" },
  { name: "PERSOL", logo: "/persol.png" },
  { name: "COMO", logo: "/como.png" },
  { name: "Teng Lay", logo: "/tenglay.png" },
];

export default function TrustBar() {
  return (
    <section className="trust-bar">
      <div className="container">

        <div className="trust-heading">
          Built and operated by Slash. Trusted by businesses since 2016.
        </div>

        <div className="trust-metrics">

          <ClutchWidget />

          <div className="trust-divider" />

          <div className="trust-experience">
            <strong>10+ years</strong>
            <span>Technology expertise</span>
          </div>

        </div>

        <div className="trust-client-label">
          Selected companies that have worked with Slash
        </div>

        <div className="trust-logos">
          {clients.map(client => (
            <div className="trust-logo" key={client.name}>
              <img src={client.logo} alt={client.name} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
