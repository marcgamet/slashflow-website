import type { Metadata } from "next";
import SupplyChainServicePage from "@/components/SupplyChainServicePage";

export const metadata: Metadata = {
  title: "EU AI Act Compliance | Supply Chain | SlashFlow",
  description: "Establish the technical controls, documentation, risk management and human oversight needed to support responsible AI adoption and address applicable EU AI Act obligations.",
};

const data = {
  "slug": "eu-ai-act-compliance",
  "name": "EU AI Act Compliance",
  "headline": "Bring AI into your supply chain responsibly.",
  "lead": "Establish the technical controls, documentation, risk management and human oversight needed to support responsible AI adoption and address applicable EU AI Act obligations.",
  "diagram": [
    "AI use case",
    "Risk assessment",
    "Technical controls",
    "Human oversight",
    "Documentation",
    "Ongoing review"
  ],
  "diagramTitle": "AI governance framework",
  "eyebrow": "AI GOVERNANCE",
  "sectionTitle": "Make governance part of your AI operations.",
  "sectionLead": "Understand how AI is used across your supply chain, establish appropriate safeguards and prepare the evidence your organisation needs to assess compliance.",
  "capabilities": [
    [
      "AI use-case assessment",
      "Identify the intended purpose, operational context and applicable risk classification of each AI system."
    ],
    [
      "Risk management",
      "Assess potential failures, inappropriate outputs, data risks and operational consequences."
    ],
    [
      "Technical documentation",
      "Document relevant system capabilities, limitations, configuration and operational controls."
    ],
    [
      "Human oversight",
      "Define review responsibilities, approval mechanisms, escalation criteria and intervention procedures."
    ],
    [
      "Monitoring and traceability",
      "Establish appropriate execution records, incident review and performance monitoring arrangements."
    ],
    [
      "Data protection support",
      "Coordinate technical safeguards and documentation relevant to applicable data protection obligations, including GDPR."
    ]
  ],
  "exampleTitle": "Govern AI-assisted procurement decisions.",
  "exampleLead": "An illustrative governance approach for an agent recommending or coordinating purchasing activities.",
  "example": [
    [
      "Classify",
      "Assess the agent's intended purpose and applicable regulatory obligations."
    ],
    [
      "Identify",
      "Review risks associated with inaccurate recommendations and unauthorised actions."
    ],
    [
      "Control",
      "Define purchasing limits, system permissions and operational safeguards."
    ],
    [
      "Oversee",
      "Assign human review responsibilities for consequential decisions."
    ],
    [
      "Document",
      "Record relevant configuration, assessments and oversight procedures."
    ],
    [
      "Review",
      "Reassess the system when its responsibilities or operating conditions change."
    ]
  ],
  "processTitle": "Build the groundwork for responsible AI adoption.",
  "process": [
    [
      "Assess",
      "Map AI systems, intended purposes, organisational roles and applicable obligations."
    ],
    [
      "Establish",
      "Implement appropriate technical controls and prepare supporting documentation."
    ],
    [
      "Maintain",
      "Review changes, incidents, operational performance and governance requirements."
    ]
  ],
  "faq": [
    [
      "Is every supply chain AI agent classified as high-risk?",
      "No. Classification depends on the system's intended purpose and the applicable provisions of the EU AI Act."
    ],
    [
      "Does SlashFlow certify our compliance?",
      "No. We support technical implementation, risk assessments and documentation. Legal compliance must be assessed for your organisation and its specific use cases."
    ],
    [
      "Who remains legally responsible?",
      "Responsibilities depend on the applicable law and the respective roles of the organisations involved, including provider and deployer obligations."
    ],
    [
      "Does this replace GDPR compliance?",
      "No. The EU AI Act and GDPR impose distinct obligations that may both apply to an AI deployment."
    ]
  ],
  "finalTitle": "Build AI capabilities with governance from the start."
};

export default function ServicePage() {
  return <SupplyChainServicePage data={data} />;
}
