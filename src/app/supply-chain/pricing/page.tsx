import TrustBar from "@/components/TrustBar";
import type { Metadata } from "next";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Supply Chain AI Agent Pricing | Slashflow",
  description:
    "Explore Slashflow Assist, Delegate and Business plans for supply chain AI agents, inventory management, procurement and operational automation.",
};

const plans = [
  {
    name: "Interact",
    tagline: "Work with AI.",
    description:
      "Access skilled AI agents whenever you need them.",
    price: "$199",
    period: "USD / month",
    intro: "What's included:",
    features: [
      "All skilled supply chain agents",
      "Operational knowledge",
      "Standard system integrations",
      "5 users",
      "Self-service credit top-ups",
      "Standard support",
    ],
    addons: [
      "Custom system integrations",
    ],
  },
  {
    name: "Delegate",
    tagline: "Let AI work for you.",
    description:
      "Delegate recurring operational tasks to your AI agents.",
    price: "$299",
    period: "USD / month",
    intro: "Everything in Interact, plus:",
    features: [
      "Scheduled execution",
      "Event-based execution",
      "Condition-based execution",
    ],
    addons: [
      "Custom system integrations",
    ],
  },
  {
    name: "Assign",
    tagline: "Make AI work your way.",
    description:
      "Build AI capabilities tailored to your business.",
    price: "On request",
    period: "Custom subscription",
    intro: "Everything in Delegate, plus:",
    features: [
      "Custom number of users",
      "Credit management",
      "Custom system integrations",
      "Multi-step automation",
      "Custom agents",
      "Private AI environment",
      "Local and offline AI",
      "EU AI Act compliance",
      "Premium service & support",
    ],
    addons: [],
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="section pricing-section">
        <div className="container">
          <div className="pricing-intro center">
            <div className="eyebrow">
              SUPPLY CHAIN · PRICING
            </div>
            <h1>Put AI to work in your supply chain.</h1>
            <p>
              Access specialised supply chain AI agents.
              Choose how you want to work with them.
            </p>
          </div>


          <div className="pricing-grid">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`pricing-card ${
                  plan.name === "Delegate"
                    ? "pricing-highlight"
                    : ""
                }`}
              >
                <h2>{plan.name}</h2>
                <h3>{plan.tagline}</h3>

                <p className="pricing-description">
                  {plan.description}
                </p>

                <div className="pricing-amount">
                  {plan.price}
                </div>

                <div className="pricing-period">
                  {plan.period}
                </div>

                <div className={
                  plan.name === "Assign"
                    ? "pricing-business-action"
                    : "pricing-action"
                }>
                  <CTA demo={plan.name === "Assign"} />
                </div>

                <div className="pricing-inclusions">
                  <h4>{plan.intro}</h4>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <span className="pricing-check">
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.addons.length > 0 && (
<div className="pricing-inclusions pricing-addons">
                  <h4>Add-ons available:</h4>
                  <ul>
                    {plan.addons.map((addon) => (
                      <li key={addon}>
                        <span className="pricing-check">
                          ✓
                        </span>
                        {addon}
                      </li>
                    ))}
                  </ul>
                </div>
)}
              </article>
            ))}
          </div>

          <p className="pricing-note center">
            Add-ons are quoted separately.
          </p>
        </div>
      </section>

      <TrustBar />

      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}
