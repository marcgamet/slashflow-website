import InterviewButton from "./InterviewButton";
import FeatureAccordion from "./FeatureAccordion";
import CTA from "./CTA";
import FAQ from "./FAQ";
import FinalCTA from "./FinalCTA";
import Footer from "./Footer";
import AgentAvatar from "./AgentAvatar";

type AgentData = {
  character?: string;
  portrait?: string;
  name: string;
  industry: string;
  headline: string;
  description: string;
  highlights: string[];
  useCases: {
    mode: string;
    title: string;
    question: string;
    answer: string;
  }[];
  featureTitle: string;
  featureDescription: string;
  features: {
    name: string;
    icon: string;
    items: string[][];
  }[];
};

function FeatureIcon({ name }: { name: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.5">
      {name === "monitor" ? (
        <>
          <rect x="3" y="4" width="18" height="13" rx="2"/>
          <path d="M8 21H16M12 17V21M6 12L9 9L12 12L17 7"/>
        </>
      ) : name === "analyse" ? (
        <>
          <circle cx="10" cy="10" r="6"/>
          <path d="M14.5 14.5L21 21M7 12V9M10 12V6M13 12V8"/>
        </>
      ) : (
        <path d="M18 8A6 6 0 0 0 6 8C6 15 3 15 3 17H21C21 15 18 15 18 8M9 20Q12 24 15 20"/>
      )}
    </svg>
  );
}

export default function AgentPage({
  agent,
}: {
  agent: AgentData;
}) {
  const character = agent.character ||
    (agent.name === "Procurement Agent" ? "Parker" : "Iris");

  return (
    <>
      <section className="section">
        <div className="container agent-hero">
          <AgentAvatar
            isParker={agent.name === "Procurement Agent"}
            portrait={agent.portrait}
            character={character}
          />

          <div>
            <div className="eyebrow">
              {agent.name}
            </div>

            <h1>Meet {character}.</h1>
            <h2 className="accent hero-subtitle">
              {agent.headline}
            </h2>
            <p>{agent.description}</p>

            <ul className="check-list">
              {agent.highlights.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="agent-hero-actions">
      <CTA />
      <InterviewButton name={character} />
    </div>

            <div className="small hero-price">
              Included in subscriptions from $199/month.
            </div>
          </div>
        </div>
      </section>

      <section className="section surface">
        <div className="container">
          <div className="center">
            <div className="eyebrow">EXAMPLE USE CASES</div>
            <h2>What your agent can do for you.</h2>
          </div>

          <div className="three-columns use-cases">
            {agent.useCases.map((item, index) => (
              <div className="card conversation"
                key={item.title}>
                <div className="eyebrow">
                  Scenario {index + 1}
                </div>

                <h3>{item.title}</h3>

                <div className="chat-bubble">
                  
                  {item.question}
                </div>

                <div className="agent-response">
                  <span className="chat-agent-face"><img
                    className="chat-avatar"
                    src={agent.portrait || (
                      agent.name === "Procurement Agent"
                        ? "/parker.png"
                        : "/iris.png"
                    )}
                    alt=""
                  /></span>
                  <div className="agent-answer">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="capabilities-intro">
            <div className="eyebrow">CAPABILITIES</div>
            <h2>{agent.featureTitle}</h2>
            <p>{agent.featureDescription}</p>
          </div>

          <div className="three-columns features">
            {agent.features.map(group => (
              <div className="feature-column"
                key={group.name}>
                <div className="feature-heading">
                  <div className="feature-icon">
                    <FeatureIcon name={group.icon}/>
                  </div>
                  <h3>{group.name}</h3>
                </div>

                {group.items.map(([title, description]) => (
                  <FeatureAccordion key={title} title={title} description={description} />
                ))}
              </div>
            ))}
          </div>
          <div className="capabilities-cta">
            <CTA demo={false} />
          </div>
        </div>
      </section>

      <FAQ />
      <FinalCTA />
      
      <Footer />
    </>
  );
}
