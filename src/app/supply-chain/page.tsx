import TrustBar from "@/components/TrustBar";
import SupplyChainIllustration from "@/components/SupplyChainIllustration";
import AgentConversation from "@/components/AgentConversation";
import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Slashflow | Give your business an AI department",
  description: "Access specialised AI agents, build custom AI capabilities and progressively transform your business.",
};

const industries = [
  {
    name: "Supply Chain",
    image: "supply-chain",
    description: "Optimise procurement, inventory, logistics and planning with skilled AI agents that understand your supply chain operations.",
    href: "/supply-chain",
    available: true
  },
  {
    name: "Hospitality",
    image: "hospitality",
    description: "Enhance guest experiences, optimise revenue and simplify everyday hotel operations with specialised hospitality AI agents.",
    href: "/hospitality",
    available: false
  },
  {
    name: "Healthcare",
    image: "healthcare",
    description: "Simplify patient administration, coordinate care and improve clinical operations with AI agents tailored to healthcare organisations.",
    href: "/healthcare",
    available: false
  }
];

const benefits = [
  ["Ease", "ease", "Simplify your everyday operations by reducing the manual work involved in checking inventory, preparing purchase orders, tracking shipments and following up with suppliers."],
  ["Peace", "peace", "Worry less about stockouts, supplier delays and delivery disruptions, knowing that your AI agents continuously monitor your operations and proactively identify potential issues."],
  ["Decide", "decide", "Make better-informed purchasing, replenishment and planning decisions by analysing demand, inventory levels, supplier performance, lead times and operational constraints."],
  ["Delegate", "delegate", "Hand over repetitive tasks such as supplier follow-ups, inventory reconciliation, shipment tracking and operational reporting, freeing your team to focus on higher-value activities."],
  ["Assign", "assign", "Entrust AI with entire operational responsibilities, such as preventing stockouts, coordinating replenishment or managing supplier performance, within your established business rules and approval processes."],
  ["Transform", "transform", "Develop capabilities previously limited by time and resources, from continuous demand analysis and proactive risk management to intelligent coordination across your entire supply chain."]
];

const journey = [
  {
    number: "01",
    title: "Interact.",
    subtitle: "Work with AI.",
    image: "interact",
    description: "Start by interacting with your agents. Ask questions, explore information and give them specific tasks to perform.",
    example: "Prepare a report on outstanding customer requests."
  },
  {
    number: "02",
    title: "Delegate.",
    subtitle: "Let AI work for you.",
    image: "responsibilities",
    description: "Give your agents recurring responsibilities that they execute automatically based on schedules, events or specific conditions.",
    example: "Every morning, review outstanding requests and alert me to urgent issues."
  },
  {
    number: "03",
    title: "Assign.",
    subtitle: "Give AI an operational role.",
    image: "roles",
    description: "Assign complex operational responsibilities involving multiple steps, systems, business rules and human approvals.",
    example: "Manage incoming requests, coordinate follow-ups, resolve routine issues and escalate exceptions."
  }
];

const improvement = [
  ["We work with industry experts.", "Capture their knowledge, experience, methodologies and ways of working."],
  ["We develop agent skills.", "Translate human expertise into practical operational capabilities."],
  ["We evaluate and reinforce.", "Test agent performance, review feedback and reinforce effective behaviours."],
  ["We continuously improve.", "Refine existing skills and develop new capabilities through validated improvements."]
];

function Photo({ name, alt }: { name: string; alt: string }) {
  return (
    <img
      className="home-photo"
      src={`/home/${name}.jpg`}
      alt={alt}
      loading={name === "hero" ? "eager" : "lazy"}
    />
  );
}

function IndustryCTA() {
  return (
    <div className="home-actions">
      <a className="home-primary" href="#industries">
        Explore your industry
        <span className="home-arrow">→</span>
      </a>
      <CTA />
    </div>
  );
}


function IndustrySelector() {
  const options = [
    {
      name: "Supply Chain",
      slug: "supply-chain",
      icon: <><path d="M1 4h14v13H1zM15 9h4l4 4v4h-8"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/></>
    },
    {
      name: "Hospitality",
      slug: "hospitality",
      icon: <><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-5h6v5M8 6h1m6 0h1M8 10h1m6 0h1"/></>
    },
    {
      name: "Healthcare",
      slug: "healthcare",
      icon: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/><path d="M3 12h5l2-4 3 8 2-4h6"/></>
    }
  ];

  return (
    <div className="hero-industry-selector">
      <div className="eyebrow">SELECT YOUR INDUSTRY</div>
      <div className="hero-industry-buttons">
        {options.map(option => (
          <Link
            key={option.slug}
            href={`/${option.slug}`}
            className={`hero-industry-button industry-${option.slug}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24"
              fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true">
              {option.icon}
            </svg>
            {option.name}
            <svg width="14" height="14" viewBox="0 0 24 24"
              fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true">
              <path d="M4 12h16m-6-6 6 6-6 6"/>
            </svg>
          </Link>
        ))}
      </div>
      
    </div>
  );
}

export default function SupplyChainHomePage() {
  return (
    <>
      <div className="slashflow-home">

        <section className="section home-hero supply-chain-hero">
          <div className="container home-split">
            <div className="home-hero-copy">
              <div className="eyebrow">A PRODUCT BY <a className="slash-brand-link" href="https://slash.co" target="_blank" rel="noopener noreferrer">SLASH</a></div>
              <h1>Specialised AI for <span className="sc-hero-gradient">Supply Chain</span></h1>
              <p className="home-lead">
  Prevent stockouts, optimise inventory, streamline procurement and delegate operational responsibilities to AI agents that understand your business.
</p>
              <CTA demo />
            </div>
            <div className="home-hero-image">
              <AgentConversation />
            </div>
          </div>
        </section>

      <TrustBar />

        <SupplyChainIllustration />


        

        

        <section className="section" id="benefits">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">BEYOND AUTOMATION</div>
              <h2>What would AI change for you?</h2>
              <p>The value of AI goes far beyond saving time.</p>
            </div>
            <div className="home-grid-three home-benefits">
              {benefits.map(([title, image, description]) => (
                <article className="home-benefit" key={title}>
                  <Photo name={image} alt={title} />
                  <h3>{title}.</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="approach">
          <div className="container">
            <div className="home-heading center">
              <div className="eyebrow">YOUR AI TRANSFORMATION JOURNEY</div>
              <h2>Start small. Think big.</h2>
              <p>Transform your business progressively, one responsibility at a time.</p>
            </div>
            <div className="home-journey">
              <div className="journey-track" aria-hidden="true">
                <svg viewBox="0 0 1000 80"
                  preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="approach-line-gradient">
                      <stop offset="0%" stopColor="#6559c3" />
                      <stop offset="50%" stopColor="#a397ef" />
                      <stop offset="100%" stopColor="#ffab70" />
                    </linearGradient>
                    <filter id="approach-dot-glow">
                      <feGaussianBlur stdDeviation="4" />
                    </filter>
                  </defs>

                  <path
                    d="M0 40 C125 0 375 0 500 40 S875 80 1000 40"
                    fill="none"
                    stroke="url(#approach-line-gradient)"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />

                  
                  <g className="approach-station" fill="#a397ef" stroke="none">

                    <circle cx="0" cy="40" r="7"
                      vectorEffect="non-scaling-stroke" />

                    <circle cx="500" cy="40" r="7"
                      vectorEffect="non-scaling-stroke" />

                    <circle cx="1000" cy="40" r="7"
                      vectorEffect="non-scaling-stroke" />

                  </g>

                  <g className="approach-moving-dot">
                    <circle r="10" fill="#ffab70"
                      opacity=".5"
                      filter="url(#approach-dot-glow)" />
                    <circle r="5" fill="#ffab70" />

                    <animateMotion
                      dur="6s"
                      repeatCount="indefinite"
                      path="M0 40 C125 0 375 0 500 40 S875 80 1000 40"
                      keyPoints="0;0;0.5;0.5;1;1"
                      keyTimes="0;0.18;0.4;0.55;0.78;1"
                      calcMode="linear"
                    />
                  </g>
                </svg>
              </div>
              {journey.map(step => (
                <article className="home-journey-step" key={step.number}>
                  
                  <div className="home-journey-copy">
                    
                    <h3>{step.title}</h3>
                    <h4>{step.subtitle}</h4>
                    <p>{step.description}</p>
                    <div className="home-example">
                      <div className="eyebrow">EXAMPLE</div>
                      <p>“{step.example}”</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="home-progression">
              Increasing autonomy <span>→</span> Increasing operational impact
            </div>
          </div>
        </section>

        <section className="glow-right section" id="expertise">
          <div className="container home-split home-experts">
            <div className="home-experts-image">
              <svg
  className="home-improvement-diagram"
  viewBox="0 0 340 290"
  role="img"
  aria-label="Continuous agent improvement through industry expertise, AI engineering, evaluation and reinforcement"
>
  <defs>
    <marker id="improvement-arrow" markerWidth="7" markerHeight="7"
      refX="5" refY="3" orient="auto">
      <path d="M0 0L6 3L0 6" fill="#a397ef" />
    </marker>
    <radialGradient id="improvement-glow">
      <stop stopColor="#6559c3" stopOpacity=".3" />
      <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
    </radialGradient>
  </defs>

  <circle cx="170" cy="145" r="140"
    fill="url(#improvement-glow)" />

  <g fill="none" stroke="#a397ef" strokeWidth="1.5"
    markerEnd="url(#improvement-arrow)">
    <path d="M232 35 Q286 40 286 111" />
    <path d="M286 173 Q286 244 232 249" />
    <path d="M108 249 Q54 244 54 173" />
    <path d="M54 111 Q54 40 108 35" />
  </g>

  {[
    { x: 110, y: 8, title: "Industry experts", sub: "Provide knowledge" },
    { x: 220, y: 115, title: "AI engineering", sub: "Develop skills" },
    { x: 110, y: 222, title: "Agent evaluation", sub: "Test performance" },
    { x: 0, y: 115, title: "Reinforcement", sub: "Refine behaviour" }
  ].map(node => (
    <g key={node.title}>
      <rect x={node.x} y={node.y}
        width="120" height="54" rx="10"
        fill="#302a46" stroke="#6559c3" />
      <text x={node.x + 60} y={node.y + 23}
        fontSize="11" textAnchor="middle" fill="#fff">
        {node.title}
      </text>
      <text x={node.x + 60} y={node.y + 39}
        fontSize="9" textAnchor="middle" fill="#bfb3ff">
        {node.sub}
      </text>
    </g>
  ))}

  <circle cx="170" cy="142" r="43"
    fill="#252238" stroke="#a397ef"
    strokeDasharray="3 4" />

  <text x="170" y="138" fontSize="10"
    textAnchor="middle" fill="#fff">
    Continuous
  </text>
  <text x="170" y="152" fontSize="10"
    textAnchor="middle" fill="#fff">
    improvement
  </text>
</svg>
            </div>
            <div>
              <div className="eyebrow">BEHIND YOUR AI AGENTS</div>
              <h2>Artificial intelligence.<br />Human expertise.</h2>
              <p>Behind every skilled agent is a continuous process of learning, evaluation and improvement, driven by real people.</p>
              <div className="home-improvement">
                {improvement.map(([title, description], i) => (
                  <div className="home-improvement-step" key={title}>
                    <span className="home-step-number">0{i + 1}</span>
                    <div>
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="industry-experts">
          <div className="container">
            <div className="home-heading center industry-experts-heading">
              <div className="eyebrow">REAL INDUSTRY EXPERTISE</div>
              <h2>Built with people who know your industry.</h2>
              <p>
                We collaborate with experienced supply chain professionals
                to translate decades of operational knowledge, methodologies
                and decision-making expertise into specialised AI capabilities.
              </p>
              <p>Meet one of the experts behind our agents.</p>
            </div>

            <article className="industry-expert-profile">
              <div className="industry-expert-photo">
                <img
                  src="/home/rob-den-otter.webp"
                  alt="Rob den Otter"
                />
              </div>

              <div className="industry-expert-copy">
                <div className="eyebrow">SUPPLY CHAIN EXPERT</div>
                <h3>Rob den Otter</h3>

                <div className="industry-expert-experience">
                  25+ years
                </div>

                <p className="industry-expert-caption">
                  Leading supply chain transformations.
                </p>

                <p className="industry-expert-description">
                  Rob helps shape our approach to stockout risk management,
                  advising on strategic decisions and defining which
                  operational risks warrant escalation.
                </p>
              </div>
            </article>
          </div>
        </section>


        

<section className="section" id="slash-company">
  <div className="container">

    <div className="slash-story">

      <div className="slash-story-copy">
        <img
          className="slash-story-logo"
          src="/slash-logo-white.png"
          alt="Slash"
        />

        <h2>SlashFlow is developed<br /><span>and operated by Slash.</span></h2>

        <p>
          For over a decade, Slash has partnered with startups, enterprises and global organisations to design, build and scale digital products, modernise technology ecosystems and solve complex business challenges.
        </p>

        <p>
          Our experience goes beyond AI. By combining business understanding, product design and deep engineering expertise, we know what it takes to integrate new technologies into real business environments and deliver lasting operational value. This is what makes Slash a trusted partner for your AI transformation.
        </p>
      </div>

      <div className="slash-story-visual">

        <img
          src="/home/slash-team.png"
          alt="Slash technology team collaborating remotely"
          loading="lazy"
        />
      </div>

    </div>

    <div className="slash-story-stats">

      <div className="slash-story-stat">
        <strong>10+</strong>
        <span>Years of innovation</span>
      </div>

      <div className="slash-story-stat">
        <strong>Global</strong>
        <span>Team of specialists</span>
      </div>

      <div className="slash-story-stat">
        <strong>Cross-industry</strong>
        <span>Technology expertise</span>
      </div>

    </div>

  </div>
</section>



        

      </div>
      <Footer />
    </>
  );
}
