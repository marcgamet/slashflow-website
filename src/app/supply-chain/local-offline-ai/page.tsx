import type { Metadata } from "next";
import SupplyChainServicePage from "@/components/SupplyChainServicePage";

export const metadata: Metadata = {
  title: "Local & Offline AI | Supply Chain | SlashFlow",
  description: "Run selected AI capabilities inside controlled cloud environments or local infrastructure when your supply chain requires greater data confidentiality, connectivity independence or control over model execution.",
};

const data = {
  "slug": "local-offline-ai",
  "name": "Local & Offline AI",
  "headline": "AI that does not depend on public AI services.",
  "lead": "Run selected AI capabilities inside controlled cloud environments or local infrastructure when your supply chain requires greater data confidentiality, connectivity independence or control over model execution.",
  "diagram": [
    "Operational data",
    "Local applications",
    "Open-weight models",
    "Local AI execution",
    "Business rules",
    "Authorised outputs"
  ],
  "diagramTitle": "Controlled model execution",
  "eyebrow": "AI WHERE YOUR OPERATIONS NEED IT",
  "sectionTitle": "Bring AI closer to your operations.",
  "sectionLead": "Choose an AI deployment architecture that reflects your facilities, security requirements and available connectivity.",
  "capabilities": [
    [
      "Open-weight AI models",
      "Select models that can run within infrastructure controlled for your business, rather than relying exclusively on public inference services."
    ],
    [
      "Internet-isolated execution",
      "Configure selected AI capabilities to operate without external model API connections."
    ],
    [
      "Local deployment",
      "Assess deployment within warehouses, factories or distribution centres where local processing is appropriate."
    ],
    [
      "Sensitive data processing",
      "Process confidential operational information within an approved execution boundary."
    ],
    [
      "Model evaluation",
      "Evaluate candidate models against your supply chain tasks, accuracy requirements and available computing resources."
    ],
    [
      "Managed model lifecycle",
      "Plan model updates, performance evaluation and infrastructure maintenance around operational requirements."
    ]
  ],
  "exampleTitle": "AI inside your distribution centre.",
  "exampleLead": "An illustrative local deployment for a facility with restricted internet connectivity.",
  "example": [
    [
      "Receive",
      "Read authorised local inventory and operational records."
    ],
    [
      "Analyse",
      "Use a locally hosted model to interpret operational information."
    ],
    [
      "Validate",
      "Check findings against inventory rules and available system data."
    ],
    [
      "Recommend",
      "Produce stock discrepancy or replenishment recommendations."
    ],
    [
      "Approve",
      "Allow authorised personnel to review consequential actions."
    ],
    [
      "Synchronise",
      "Exchange approved information with central systems when permitted."
    ]
  ],
  "processTitle": "Choose the right model and deployment architecture.",
  "process": [
    [
      "Assess",
      "Review connectivity, hardware, security constraints and the tasks AI must perform."
    ],
    [
      "Evaluate",
      "Test suitable models and deployment options against representative operational scenarios."
    ],
    [
      "Deploy",
      "Configure the approved environment and establish monitoring and maintenance procedures."
    ]
  ],
  "faq": [
    [
      "Does offline AI mean no internet connection?",
      "Selected model inference and local tasks can operate without internet access. Other functions may still require authorised connectivity or synchronisation."
    ],
    [
      "Can we run AI on our own hardware?",
      "This can be assessed based on available hardware, model requirements and operational constraints."
    ],
    [
      "Are local models as capable as cloud models?",
      "Performance varies by model and task. We evaluate suitability against your actual requirements rather than assuming equivalent capabilities."
    ],
    [
      "Can offline agents access external supplier systems?",
      "Only when appropriate connectivity is available and authorised. Fully disconnected deployments cannot retrieve live external information."
    ]
  ],
  "finalTitle": "Deploy AI on terms that fit your operations."
};

export default function ServicePage() {
  return <SupplyChainServicePage data={data} />;
}
