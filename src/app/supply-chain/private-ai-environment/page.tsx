import type { Metadata } from "next";
import SupplyChainServicePage from "@/components/SupplyChainServicePage";

export const metadata: Metadata = {
  title: "Private AI Environment | Supply Chain | SlashFlow",
  description: "Operate your supply chain AI capabilities within dedicated infrastructure designed to protect sensitive commercial information, control system access and isolate your operations from other customers.",
};

const data = {
  "slug": "private-ai-environment",
  "name": "Private AI Environment",
  "headline": "Your AI. Your own environment.",
  "lead": "Operate your supply chain AI capabilities within dedicated infrastructure designed to protect sensitive commercial information, control system access and isolate your operations from other customers.",
  "diagram": [
    "ERP",
    "Warehouse systems",
    "Supplier data",
    "AI agents",
    "Access controls",
    "Operational monitoring"
  ],
  "diagramTitle": "Your private AI environment",
  "eyebrow": "CONTROL OVER YOUR AI",
  "sectionTitle": "Your supply chain data deserves its own space.",
  "sectionLead": "Supplier contracts, purchasing prices, inventory strategies and customer information are valuable business assets. Your AI architecture should reflect their sensitivity.",
  "capabilities": [
    [
      "Dedicated cloud infrastructure",
      "Provision an isolated customer environment on AWS, with infrastructure configured around your operational requirements."
    ],
    [
      "Customer isolation",
      "Separate your AI workloads, operational records and application access from those of other customers."
    ],
    [
      "Controlled connectivity",
      "Restrict network access and establish approved connections to the business systems your agents require."
    ],
    [
      "Private model execution",
      "Use open-weight AI models inside an internet-isolated environment where your security requirements call for it."
    ],
    [
      "Restricted system access",
      "Limit agent permissions to the applications, records and actions needed for their assigned responsibilities."
    ],
    [
      "Managed infrastructure",
      "Access technical specialists to maintain the environment, monitor its operation and manage approved infrastructure changes."
    ]
  ],
  "exampleTitle": "Keep sensitive purchasing information under control.",
  "exampleLead": "A procurement agent can work with commercially sensitive information inside an environment configured around your security policies.",
  "example": [
    [
      "Connect",
      "Establish authorised connections to purchasing and supplier systems."
    ],
    [
      "Restrict",
      "Give the agent only the permissions required for its responsibilities."
    ],
    [
      "Process",
      "Analyse supplier quotations and purchasing information inside the configured environment."
    ],
    [
      "Control",
      "Apply purchasing policies and human approval requirements."
    ],
    [
      "Record",
      "Maintain appropriate execution and access records."
    ],
    [
      "Monitor",
      "Review infrastructure health, access and operational exceptions."
    ]
  ],
  "processTitle": "A private environment built around your requirements.",
  "process": [
    [
      "Assess",
      "Identify data sensitivity, system connectivity and security requirements."
    ],
    [
      "Provision",
      "Configure dedicated infrastructure, permissions, network controls and model deployment."
    ],
    [
      "Manage",
      "Maintain the environment and review its security and operational performance."
    ]
  ],
  "faq": [
    [
      "Is our environment shared with other customers?",
      "The private environment is provisioned for your organisation, with customer-specific isolation."
    ],
    [
      "Does private AI require public AI APIs?",
      "An internet-isolated configuration can use locally hosted open-weight models instead of external inference services."
    ],
    [
      "Can private AI connect to our ERP?",
      "Yes, subject to your network policies, available interfaces and approved connectivity arrangements."
    ],
    [
      "Does private infrastructure guarantee compliance?",
      "No. Infrastructure isolation supports security and compliance, but appropriate organisational controls, assessments and legal obligations must also be addressed."
    ]
  ],
  "finalTitle": "Take control of where your AI operates."
};

export default function ServicePage() {
  return <SupplyChainServicePage data={data} />;
}
