import type { Metadata } from "next";
import SupplyChainServicePage from "@/components/SupplyChainServicePage";

export const metadata: Metadata = {
  title: "Premium Service & Support | Supply Chain | SlashFlow",
  description: "As AI takes on increasingly important supply chain responsibilities, access the specialists, monitoring and technical support needed to maintain reliable operational capabilities.",
};

const data = {
  "slug": "premium-support",
  "name": "Premium Service & Support",
  "headline": "AI operations you don't have to manage alone.",
  "lead": "As AI takes on increasingly important supply chain responsibilities, access the specialists, monitoring and technical support needed to maintain reliable operational capabilities.",
  "diagram": [
    "Agent monitoring",
    "Incident detection",
    "Technical support",
    "Resolution",
    "Performance review",
    "Continuous improvement"
  ],
  "diagramTitle": "Managed AI operations",
  "eyebrow": "BEYOND IMPLEMENTATION",
  "sectionTitle": "Building AI is only the beginning.",
  "sectionLead": "Keep your agents, automations, integrations and infrastructure under active management as your supply chain evolves.",
  "capabilities": [
    [
      "Operational monitoring",
      "Monitor agent execution, system connections and technical health to identify failures and operational exceptions."
    ],
    [
      "Incident management",
      "Investigate reported or detected issues, assess their impact and coordinate corrective actions."
    ],
    [
      "Integration maintenance",
      "Maintain supported connections to ERP, warehouse, transport and other operational systems."
    ],
    [
      "Continuous improvement",
      "Review execution quality, operational feedback and recurring exceptions to identify opportunities for improvement."
    ],
    [
      "Dedicated point of contact",
      "Access a designated contact to coordinate technical assistance and service-related requests."
    ],
    [
      "Extended service coverage",
      "Define support hours, incident priorities, escalation arrangements and service levels around your operational requirements."
    ]
  ],
  "exampleTitle": "When a critical replenishment automation stops.",
  "exampleLead": "An example of how managed AI operations can support your team when a technical issue affects an operational process.",
  "example": [
    [
      "Detect",
      "Identify a failed execution or receive an incident report."
    ],
    [
      "Assess",
      "Determine affected systems, responsibilities and operational impact."
    ],
    [
      "Investigate",
      "Review execution records, integration status and recent changes."
    ],
    [
      "Resolve",
      "Implement an appropriate correction or coordinate a workaround."
    ],
    [
      "Validate",
      "Confirm that the affected capability is operating as expected."
    ],
    [
      "Improve",
      "Review the incident and identify measures to reduce recurrence."
    ]
  ],
  "processTitle": "Support aligned with your operational priorities.",
  "process": [
    [
      "Define",
      "Agree critical processes, service hours, incident priorities and escalation responsibilities."
    ],
    [
      "Operate",
      "Monitor supported capabilities and coordinate maintenance and incident handling."
    ],
    [
      "Review",
      "Evaluate recurring issues, service performance and improvement opportunities."
    ]
  ],
  "faq": [
    [
      "What support is available?",
      "Support can include monitoring, incident handling, technical maintenance and a designated contact, according to the agreed service scope."
    ],
    [
      "Is 24/7 support available?",
      "Extended coverage can be discussed and agreed according to your operational needs. It is not automatically included."
    ],
    [
      "What happens when an agent stops working?",
      "Our specialists investigate and coordinate corrective actions in accordance with the agreed incident management procedures and service levels."
    ],
    [
      "Are response and resolution times guaranteed?",
      "Specific commitments depend on the agreed SLA, incident severity, service hours and technical dependencies."
    ]
  ],
  "finalTitle": "Keep your supply chain AI working as your business evolves."
};

export default function ServicePage() {
  return <SupplyChainServicePage data={data} />;
}
