import TrustBar from "@/components/TrustBar";
import PremiumSupportDiagram from "@/components/PremiumSupportDiagram";
import EUComplianceDiagram from "@/components/EUComplianceDiagram";
import FAQ from "@/components/FAQ";
import LocalOfflineDiagram from "@/components/LocalOfflineDiagram";
import PrivateEnvironmentDiagram from "@/components/PrivateEnvironmentDiagram";
import CustomAgentDiagram from "@/components/CustomAgentDiagram";
import CUVInterface from "@/components/CUVInterface";

import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Link from "next/link";

export type ServiceContent = {
  slug: string;
  name: string;
  headline: string;
  lead: string;
  diagram: string[];
  diagramTitle: string;
  eyebrow: string;
  sectionTitle: string;
  sectionLead: string;
  capabilities: string[][];
  exampleTitle: string;
  exampleLead: string;
  example: string[][];
  processTitle: string;
  process: string[][];
  faq: string[][];
  finalTitle: string;
};

function ServiceDiagram({ data }: { data: ServiceContent }) {
  const positions = [
    [250, 45], [415, 135], [415, 365],
    [250, 455], [85, 365], [85, 135]
  ];

  return (
    <svg viewBox="0 0 500 500"
      className="scs-diagram"
      role="img"
      aria-label={data.diagramTitle}>
      <defs>
        <radialGradient id="scs-glow">
          <stop stopColor="#6559c3" stopOpacity=".4" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="250" cy="250" r="245" fill="url(#scs-glow)" />

      {positions.map(([x, y], i) => {
        const path = `M${x} ${y} L250 250`;

        return (
          <g key={i}>
            <path d={path} fill="none" stroke="#8875c4"
              strokeWidth="1.5" strokeDasharray="4 6" />
            <circle r="4" fill="#ffab70" className="scs-particle">
              <animateMotion path={path} dur="3.5s"
                begin={`${i * .5}s`}
                repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}

      {positions.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 79} y={y - 24}
            width="158" height="48" rx="10"
            fill="#29243a" stroke="#71619b" />
          <text x={x} y={y + 4}
            textAnchor="middle" fill="#e1d9fa"
            fontSize="12">
            {data.diagram[i]}
          </text>
        </g>
      ))}

      <rect x="142" y="200" width="216" height="100"
        rx="18" fill="#30274c" stroke="#a397ef" />

      <text x="250" y="240" textAnchor="middle"
        fontSize="11" letterSpacing="2" fill="#b5a7f4">
        YOUR SUPPLY CHAIN
      </text>

      <text x="250" y="265" textAnchor="middle"
        fontSize="14" fontWeight="600" fill="white">
        {data.diagramTitle}
      </text>
    </svg>
  );
}

export default function SupplyChainServicePage({
  data
}: {
  data: ServiceContent
}) {
  return (
    <>
      <div className="slashflow-home scs-page">

        <section className="section home-hero">
          <div className="container home-split">
            <div className="home-hero-copy">
              <div className="eyebrow">
                SUPPLY CHAIN · {data.name.toUpperCase()}
              </div>
              <h1>{data.headline}</h1>
              <p className="home-lead">{data.lead}</p>
              <CTA demoOnly demoLabel="Talk to an expert" />
            </div>
            <div className="home-hero-image">
              {data.slug === "multi-step-automation" ? (
                <CUVInterface />
              ) : (
                data.slug === "custom-agents" ? (
          <CustomAgentDiagram />
        ) : (
          data.slug === "private-ai-environment" ? (
          <PrivateEnvironmentDiagram />
        ) : (
          data.slug === "local-offline-ai" ? (
          <LocalOfflineDiagram />
        ) : (
          data.slug === "eu-ai-act-compliance" ? (
          <EUComplianceDiagram />
        ) : (
          data.slug === "premium-support" ? (
          <PremiumSupportDiagram />
        ) : (
          <ServiceDiagram data={data} />
        )
        )
        )
        )
        )
              )}
            </div>
          </div>
        </section>

        <TrustBar />


        <section className="section scs-capabilities">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">{data.eyebrow}</div>
              <h2>{data.sectionTitle}</h2>
              <p>{data.sectionLead}</p>
            </div>

            <div className="ad-grid-three">
              {data.capabilities.map(([title, description]) => (
                <article className="ad-card ad-service" key={title}>
                  <div className="ad-service-line" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section scs-example">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">IN PRACTICE</div>
              <h2>{data.exampleTitle}</h2>
              <p>{data.exampleLead}</p>
            </div>

            <div className="scs-flow">
              {data.example.map(([title, description], i) => (
                <article className="scs-flow-step" key={title}>
                  <div className="scs-flow-number">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section scs-process">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">HOW WE WORK</div>
              <h2>{data.processTitle}</h2>
            </div>

            <div className="scs-process-grid">
              {data.process.map(([title, description], i) => (
                <article key={title}>
                  <div className="scs-process-number">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="scs-process-station" />
                  <h3>{title}.</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FAQ questions={data.faq} />

        <section className="section">
          <div className="container">
            <div className="ad-final">
              <div className="eyebrow">YOUR AI DEPARTMENT</div>
              <h2>{data.finalTitle}</h2>
              <p>
                Explore what this could look like
                within your supply chain.
              </p>
              <CTA demoOnly demoLabel="Talk to an expert" />
            </div>
            <div className="scs-back">
              
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
}
