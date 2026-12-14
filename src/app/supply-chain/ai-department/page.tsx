import TrustBar from "@/components/TrustBar";

import type { Metadata } from "next";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Your Supply Chain AI Department | SlashFlow",
  description:
    "Access the people, platform and processes needed to develop, operate and continuously improve AI across your supply chain.",
};

const pillars = [
  {
    number: "01",
    title: "People",
    subtitle: "The expertise.",
    description: "Access supply chain experts, AI engineers and technology specialists who understand your operational challenges and know how to address them with AI.",
    capabilities: [
      ["AI strategy", "Identify opportunities to reduce stockouts, optimise working capital, improve supplier performance and increase operational efficiency."],
      ["Industry expertise", "Translate expertise in demand planning, procurement, inventory management and logistics into practical AI capabilities."],
      ["AI engineering", "Develop agents and automation around your replenishment strategies, procurement policies and logistics processes."]
    ]
  },
  {
    number: "02",
    title: "Platform",
    subtitle: "The technology.",
    description: "Connect your AI agents to the systems, operational data and technology infrastructure that power your supply chain.",
    capabilities: [
      ["Specialised agents", "Access skilled agents across planning, procurement, inventory, inbound and outbound logistics, customer operations and returns."],
      ["System integrations", "Connect your ERP, WMS, TMS, supplier portals, forecasting tools and other supply chain applications."],
      ["AI infrastructure", "Operate AI within a managed environment suited to your operational volumes, system availability and data security requirements."]
    ]
  },
  {
    number: "03",
    title: "Processes",
    subtitle: "The discipline.",
    description: "Establish the processes needed to deploy, monitor and continuously improve AI across your supply chain while maintaining operational control.",
    capabilities: [
      ["AI implementation", "Map your operational processes, define business rules and implement AI capabilities around real supply chain requirements."],
      ["Continuous improvement", "Evaluate agent performance against operational objectives such as stock availability, inventory accuracy, supplier reliability and delivery performance."],
      ["AI governance", "Define purchasing limits, approval thresholds, escalation procedures, access permissions and human oversight."]
    ]
  }
];

const services = [
  {
    title: "Multi-step Automation",
    href: "/supply-chain/multi-step-automation",
    description: "Automate end-to-end replenishment, purchase order management, stock transfers and shipment exception handling across multiple systems and approval processes."
  },
  {
    title: "Custom Agents",
    href: "/supply-chain/custom-agents",
    description: "Create agents that understand your inventory policies, supplier agreements, planning methodologies, warehouse constraints and operational priorities."
  },
  {
    title: "Private AI Environment",
    href: "/supply-chain/private-ai-environment",
    description: "Protect sensitive supplier agreements, purchasing prices, inventory data, customer information and operational strategies within a dedicated AI environment."
  },
  {
    title: "Local & Offline AI",
    href: "/supply-chain/local-offline-ai",
    description: "Deploy AI capabilities within warehouses, distribution centres and other facilities where connectivity, latency or data confidentiality require local processing."
  },
  {
    title: "EU AI Act Compliance",
    href: "/supply-chain/eu-ai-act-compliance",
    description: "Establish appropriate AI governance, documentation, risk assessments and human oversight for AI-assisted supply chain decisions."
  },
  {
    title: "Premium Service & Support",
    href: "/supply-chain/premium-support",
    description: "Access technical assistance, monitoring and service coverage aligned with the operating hours and criticality of your supply chain processes."
  }
];

const specialists = [
  ["AI Strategists", "Identify opportunities across your supply chain and prioritise initiatives based on operational impact and business value."],
  ["Industry Experts", "Bring expertise in forecasting, inventory optimisation, procurement, warehousing and distribution into your AI agents."],
  ["AI Engineers", "Develop agents capable of analysing operational data, coordinating activities and executing complex supply chain processes."],
  ["Integration Engineers", "Connect your AI agents with ERP, WMS, TMS, supplier platforms and operational data sources."],
  ["Cloud & Security Specialists", "Manage the infrastructure and security controls required to protect sensitive supply chain data and support reliable operations."],
  ["AI Operations Specialists", "Monitor agent execution, investigate operational exceptions and continuously improve AI capabilities based on feedback."]
];

const stages = [
  {
    title: "Skilled Agents",
    description: "Start by analysing stockout risks, reviewing demand forecasts or following up with suppliers.",
    count: 1
  },
  {
    title: "Connected Agents",
    description: "Connect planning, inventory and procurement agents to coordinate replenishment and prevent operational disruptions.",
    count: 3
  },
  {
    title: "AI Department",
    description: "Coordinate AI capabilities across planning, procurement, warehousing, logistics, distribution and customer operations.",
    count: 6
  }
];

function DepartmentDiagram() {
  const nodes = [
    { x: 250, y: 48, label: "AI Strategy" },
    { x: 90, y: 135, label: "AI Expertise" },
    { x: 410, y: 135, label: "Infrastructure" },
    { x: 90, y: 365, label: "AI Operations" },
    { x: 410, y: 365, label: "Integrations" },
    { x: 250, y: 452, label: "Governance" }
  ];

  return (
    <svg viewBox="0 0 500 500" className="ad-hero-diagram"
      role="img" aria-label="The capabilities of your AI department">
      <defs>
        <radialGradient id="ad-glow">
          <stop stopColor="#6559c3" stopOpacity=".35" />
          <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="250" cy="250" r="245" fill="url(#ad-glow)" />

      {nodes.map((node, i) => {
        const path = `M250 250 L${node.x} ${node.y}`;

        return (
          <g key={node.label}>
            <path d={path} fill="none" stroke="#8875c4"
              strokeWidth="1.5" strokeDasharray="4 6" />
            <circle r="4" fill="#ffab70" className="ad-particle">
              <animateMotion
                path={path}
                dur="3.5s"
                begin={`${i * .45}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        );
      })}

      {nodes.map(node => (
        <g key={node.label}>
          <rect x={node.x - 72} y={node.y - 25}
            width="144" height="50" rx="12"
            fill="#29243a" stroke="#71619b" />
          <text x={node.x} y={node.y + 5}
            fill="#e1d9fa" fontSize="14" textAnchor="middle">
            {node.label}
          </text>
        </g>
      ))}

      <rect x="160" y="195" width="180" height="110"
        rx="20" fill="#30274c" stroke="#a397ef" strokeWidth="1.5" />

      <text x="250" y="239" textAnchor="middle"
        fontSize="11" letterSpacing="2" fill="#b5a7f4">
        YOUR SUPPLY CHAIN
      </text>
      <text x="250" y="266" textAnchor="middle"
        fontSize="22" fontWeight="600" fill="white">
        AI Department
      </text>
    </svg>
  );
}

function GrowthDiagram() {
  return (
    <div className="ad-growth">
      {stages.map(stage => (
        <article className="ad-growth-stage" key={stage.title}>
          <div className="ad-agent-cluster">
            {Array.from({ length: stage.count }).map((_, i) => (
              <div className="ad-mini-agent" key={i}>
                <svg viewBox="0 0 32 32" width="28" height="28"
                  fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="16" cy="10" r="5" />
                  <path d="M6 27v-3c0-5 4-8 10-8s10 3 10 8v3" />
                </svg>
              </div>
            ))}
          </div>
          <div className="ad-growth-station" />
          <h3>{stage.title}</h3>
          <p>{stage.description}</p>
        </article>
      ))}
    </div>
  );
}

function SecurityDiagram() {
  return (
    <div className="ad-security-diagram">
      <div className="ad-security-label">
        YOUR PRIVATE AI ENVIRONMENT
      </div>
      <div className="ad-security-systems">
        <span>ERP</span>
        <span>WMS</span>
        <span>TMS</span>
        <span>Supply chain data</span>
      </div>
      <div className="ad-security-connection" />
      <div className="ad-security-core">
        Your AI Department
      </div>
      <div className="ad-security-connection" />
      <div className="ad-security-controls">
        <span>Access controls</span>
        <span>Operational policies</span>
        <span>Human approvals</span>
        <span>Monitoring</span>
      </div>
      <div className="ad-security-boundary">
        Controlled external connections
      </div>
    </div>
  );
}

export default function AIDepartmentPage() {
  return (
    <>
      <div className="slashflow-home ai-department-page">

        <section className="section home-hero">
          <div className="container home-split">
            <div className="home-hero-copy">
              <div className="eyebrow">YOUR AI DEPARTMENT</div>
              <h1>Your supply chain AI department.</h1>
              <p className="home-lead">
                Bring AI into every area of your supply chain, from demand
                planning and procurement to inventory, logistics and
                distribution. Access the expertise, technology and
                operational support you need without building an
                internal AI department.
              </p>
              <div className="ad-hero-price">
                <span>Starting from</span>
                <strong>$3,000 <small>/ month</small></strong>
              </div>
              <CTA demoOnly demoLabel="Talk to an expert" />
            </div>
            <div className="home-hero-image">
              <DepartmentDiagram />
            </div>
          </div>
        </section>

        <TrustBar />


        <section className="section" id="department-pillars">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">MORE THAN TECHNOLOGY</div>
              <h2>Everything it takes to bring AI into your supply chain.</h2>
              <p>Supply chain expertise, AI technology and operational discipline. All working together.</p>
            </div>

            <div className="ad-grid-three">
              {pillars.map(pillar => (
                <article className="ad-card ad-pillar" key={pillar.title}>
                  <div className="ad-number">{pillar.number}</div>
                  <h3>{pillar.title}.</h3>
                  <h4>{pillar.subtitle}</h4>
                  <p>{pillar.description}</p>
                  <div className="ad-pillar-capabilities">
                    {pillar.capabilities.map(([title, description]) => (
                      <div key={title}>
                        <h5>{title}</h5>
                        <p>{description}</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="department-capabilities">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">BEYOND SKILLED AGENTS</div>
              <h2>Build AI around your supply chain operations.</h2>
              <p>
                Every supply chain operates differently. Develop AI capabilities
                around your suppliers, warehouses, distribution networks,
                operational policies and business systems.
              </p>
            </div>
            <div className="ad-grid-three">
              {services.map(service => (
                <Link
                  href={service.href}
                  className="ad-card ad-service ad-service-link"
                  key={service.title}
                >
                  <div className="ad-service-line" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section glow-right" id="department-people">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">YOUR AI SPECIALISTS</div>
              <h2>AI specialists who understand supply chain.</h2>
              <p>
                Supply chain operations are complex, interconnected and
                constantly evolving. Our specialists combine industry
                knowledge and technical expertise to develop, operate
                and continuously improve your AI capabilities.
              </p>
            </div>

            <div className="ad-team-photo">
              <img src="/home/slash-team.png" alt="The Slash team" />
            </div>

            <div className="ad-grid-three ad-specialists">
              {specialists.map(([title, description]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="department-growth">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">YOUR AI TRANSFORMATION JOURNEY</div>
              <h2>From individual tasks to connected supply chain operations.</h2>
              <p>
                Start with a specific operational challenge and progressively
                extend AI across your supply chain, connecting agents,
                departments and business systems.
              </p>
            </div>
            <GrowthDiagram />
            <div className="ad-progression">
              Increasing autonomy
              <span>→</span>
              Increasing capabilities
              <span>→</span>
              Increasing operational impact
            </div>
          </div>
        </section>

        <section className="section glow-right" id="department-security">
          <div className="container home-split">
            <div className="ad-security-copy">
              <div className="eyebrow">SECURITY, PRIVACY & GOVERNANCE</div>
              <h2>Your supply chain. Your data. Your rules.</h2>
              <p>
                Your supply chain relies on sensitive information, from
                supplier contracts and purchasing prices to inventory
                levels, demand forecasts and customer orders.
                Maintaining control over this information is essential.
              </p>
              <p>
                We help you establish an AI environment that respects your
                procurement policies, approval thresholds, system access
                permissions and data confidentiality requirements.
                Your teams retain control over critical operational
                and commercial decisions.
              </p>
            </div>
            <SecurityDiagram />
          </div>
        </section>

        <section className="section" id="department-pricing">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">YOUR AI DEPARTMENT</div>
              <h2>Your supply chain AI department. One monthly subscription.</h2>
              <p>
                An AI department tailored to your supply chain complexity,
                operational priorities, business systems and
                transformation objectives.
              </p>
            </div>

            <article className="ad-pricing-card">
              <div>
                <div className="eyebrow">STARTING FROM</div>
                <div className="ad-price">$3,000</div>
                <p>USD / month</p>
                <CTA demoOnly demoLabel="Talk to an expert" />
              </div>

              <div className="ad-pricing-features">
                <h3>Build your AI department around:</h3>
                {[
                  "Supply chain AI strategy and industry expertise",
                  "Specialised supply chain AI agents",
                  "Custom supply chain automation and agents",
                  "Managed AI infrastructure",
                  "ERP, WMS, TMS and other system integrations",
                  "Operational monitoring and continuous improvement",
                  "AI governance and supply chain operational support"
                ].map(feature => (
                  <div className="ad-pricing-feature" key={feature}>
                    <span>✓</span>{feature}
                  </div>
                ))}
              </div>
            </article>
            <p className="ad-pricing-note">
              Your subscription is tailored to the scope, infrastructure,
              capabilities and level of support required.
            </p>
            <div className="ad-pricing-link">
              <Link href="/supply-chain/pricing">
                Explore skilled agent pricing →
              </Link>
            </div>
          </div>
        </section>

        <FAQ />

        <section className="section">
          <div className="container">
            <div className="ad-final">
              <h2>
                You run your supply chain.
                <span>We run your AI department.</span>
              </h2>
              <p>Let's explore where AI could make the greatest difference in your supply chain.</p>
              <CTA demoOnly demoLabel="Talk to an expert" />
            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
}
