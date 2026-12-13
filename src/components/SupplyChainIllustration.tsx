
"use client";

import Link from "next/link";

const agents = [
  {
    "name": "Paul",
    "role": "Planning",
    "image": "/paul.png",
    "href": "/supply-chain/agents/planning",
    "x": 450,
    "y": 42,
    "description": "Forecast demand, anticipate inventory requirements and coordinate supply planning."
  },
  {
    "name": "Parker",
    "role": "Procurement",
    "image": "/parker.png",
    "href": "/supply-chain/agents/procurement",
    "x": 90,
    "y": 330,
    "description": "Optimise purchasing decisions, prepare purchase orders and coordinate suppliers."
  },
  {
    "name": "Ian",
    "role": "Inbound Logistics",
    "image": "/ian.png",
    "href": "/supply-chain/agents/inbound-logistics",
    "x": 270,
    "y": 330,
    "description": "Monitor incoming shipments, anticipate delays and coordinate receiving activities."
  },
  {
    "name": "Iris",
    "role": "Inventory",
    "image": "/iris.png",
    "href": "/supply-chain/agents/stockout-manager",
    "x": 450,
    "y": 330,
    "description": "Prevent stockouts, recommend replenishment quantities and optimise inventory levels."
  },
  {
    "name": "Owen",
    "role": "Outbound Logistics",
    "image": "/owen.png",
    "href": "/supply-chain/agents/outbound-logistics",
    "x": 630,
    "y": 330,
    "description": "Coordinate outbound shipments, optimise distribution and monitor deliveries."
  },
  {
    "name": "Chloe",
    "role": "Customer",
    "image": "/chloe.png",
    "href": "/supply-chain/agents/customer",
    "x": 810,
    "y": 330,
    "description": "Manage customer enquiries, provide order updates and coordinate issue resolution."
  },
  {
    "name": "Rose",
    "role": "Returns",
    "image": "/rose.png",
    "href": "/supply-chain/agents/returns",
    "x": 630,
    "y": 440,
    "description": "Coordinate product returns, investigate return reasons and manage reverse logistics."
  },
  {
    "name": "Maya",
    "role": "Master Data",
    "image": "/maya.png",
    "href": "/supply-chain/agents/master-data",
    "x": 450,
    "y": 540,
    "description": "Maintain accurate product, supplier and operational data across business systems."
  }
];

export default function SupplyChainIllustration() {
  return (
    <section className="section" id="supply-chain-agents">
      <div className="container">
        <div className="sci-heading">
          <div className="eyebrow">YOUR SUPPLY CHAIN AI TEAM</div>
          <h2>Specialised AI across your entire supply chain.</h2>
          <p>
            From planning and procurement to delivery and returns,
            discover where AI agents can support your operations.
          </p>
        </div>

        <div className="sci-scroll">
          <div className="sci-map">
            <svg
              viewBox="0 0 900 600"
              className="sci-diagram"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="sci-glow">
                  <stop stopColor="#6559c3" stopOpacity=".25" />
                  <stop offset="1" stopColor="#6559c3" stopOpacity="0" />
                </radialGradient>

                <marker id="sci-arrow" markerWidth="7"
                  markerHeight="7" refX="5" refY="3" orient="auto">
                  <path d="M0 0L6 3L0 6" fill="none" stroke="#9584dc" />
                </marker>
              </defs>

              <ellipse cx="450" cy="290" rx="450" ry="290"
                fill="url(#sci-glow)" />

              {/* Planning and information connections */}
              <g className="sci-data-lines">
                <path d="M450 76V105H90V205" />
                <path d="M450 105H810V205" />
                <path d="M270 105V205M450 105V205M630 105V205" />
                <path d="M90 275V297M270 275V297M450 275V297M630 275V297M810 275V297" />
                <path d="M90 364V490H810V364" />
                <path d="M270 364V490M450 364V506M630 364V403" />
              </g>

              {/* Physical flow of goods */}
              <g className="sci-goods-lines" markerEnd="url(#sci-arrow)">
                <path d="M135 240H220" />
                <path d="M315 240H400" />
                <path d="M495 240H580" />
                <path d="M675 240H760" />
                <path d="M810 365V440H715" />
                <path d="M545 440H450V365" />
              </g>

              <g className="sci-moving-goods">
                <path d="M135 240H220M315 240H400M495 240H580M675 240H760" />
              </g>

              {/* Supplier factory */}
              <g className="sci-building" transform="translate(52 192)">
                <path d="M0 70V27L22 38V22L44 34V15H65V70Z" />
                <path d="M48 15V0H59V15" />
                <path className="sci-window"
                  d="M8 48H17V57H8ZM27 48H36V57H27ZM46 48H55V57H46Z" />
              </g>

              {/* Inbound truck */}
              <g className="sci-building" transform="translate(231 209)">
                <path d="M0 3H51V38H0ZM51 15H65L78 29V38H51Z" />
                <path className="sci-window" d="M56 19H63L70 28H56Z" />
                <circle cx="15" cy="40" r="8" fill="#15151f" />
                <circle cx="64" cy="40" r="8" fill="#15151f" />
              </g>

              {/* Warehouse */}
              <g className="sci-building" transform="translate(409 189)">
                <path d="M0 24L41 0L82 24V73H0Z" />
                <path d="M17 73V34H65V73M17 44H65M17 54H65M17 64H65"
                  fill="none" />
                <path d="M34 14H48" stroke="#e9a16e" />
              </g>

              {/* Distribution truck */}
              <g className="sci-building" transform="translate(591 209)">
                <path d="M0 3H51V38H0ZM51 15H65L78 29V38H51Z" />
                <path className="sci-window" d="M56 19H63L70 28H56Z" />
                <circle cx="15" cy="40" r="8" fill="#15151f" />
                <circle cx="64" cy="40" r="8" fill="#15151f" />
                <path d="M9 12H38M9 20H29" stroke="#e9a16e" />
              </g>

              {/* Customer location */}
              <g className="sci-building" transform="translate(776 193)">
                <path d="M3 25H65V68H3Z" />
                <path className="sci-window" d="M0 25L9 5H59L68 25Z" />
                <path d="M12 5L8 25M25 5L24 25M43 5L44 25M56 5L60 25M13 68V40H30V68M40 40H57V54H40Z" />
              </g>

              <g className="sci-stage-labels">
                <text x="90" y="283">Suppliers</text>
                <text x="270" y="283">Inbound transport</text>
                <text x="450" y="283">Warehouse</text>
                <text x="630" y="283">Distribution</text>
                <text x="810" y="283">Customers</text>
              </g>

              
            </svg>

            {agents.map(agent => {
              const content = (
                <>
                  <span className="sci-agent-face"><img src={agent.image} alt="" className="sci-avatar" /></span>
                  <div className="sci-agent-label">
                    <span>Agent {agent.name}</span>
                    <strong>{agent.role}</strong>
                  </div>
                </>
              );

              return (
                <div
                  key={agent.name}
                  className={
                    "sci-agent-position" +
                    (agent.x < 180 ? " sci-left" : "") +
                    (agent.x > 720 ? " sci-right" : "") +
                    (agent.y < 100 ? " sci-top" : "")
                  }
                  style={{
                    left: `${agent.x / 9}%`,
                    top: `${agent.y / 6}%`
                  }}
                >
                  {agent.href ? (
                    <Link href={agent.href} className="sci-agent">
                      {content}
                    </Link>
                  ) : (
                    <div className="sci-agent" tabIndex={0}>
                      {content}
                    </div>
                  )}

                  <div className="sci-tooltip">
                    <div className="sci-tooltip-name">
                      Agent {agent.name}
                    </div>
                    <h3>{agent.role}</h3>
                    <p>{agent.description}</p>
                  </div>

                  
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
