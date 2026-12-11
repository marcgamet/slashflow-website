import type { Metadata } from "next";
import SupplyChainServicePage from "@/components/SupplyChainServicePage";

export const metadata: Metadata = {
  title: "Multi-step Automation | Supply Chain | SlashFlow",
  description: "Move beyond individual tasks. Connect AI agents, business systems and operational decisions to automate complex processes across procurement, inventory, warehousing and distribution.",
};

const data = {
  "slug": "multi-step-automation",
  "name": "Multi-step Automation",
  "headline": "Automate entire supply chain processes.",
  "lead": "Move beyond individual tasks. Connect AI agents, business systems and operational decisions to automate complex processes across procurement, inventory, warehousing and distribution.",
  "diagram": [
    "Operational event",
    "Analyse information",
    "Evaluate business rules",
    "Execute actions",
    "Human approval",
    "Monitor outcome"
  ],
  "diagramTitle": "Connected execution",
  "eyebrow": "CONNECTED SUPPLY CHAIN OPERATIONS",
  "sectionTitle": "From individual tasks to end-to-end execution.",
  "sectionLead": "Coordinate repetitive work across systems and teams while keeping critical operational decisions under your control.",
  "capabilities": [
    [
      "Purchase order management",
      "Review outstanding orders, identify missing confirmations, follow up with suppliers and escalate delivery risks."
    ],
    [
      "Blocked inventory",
      "Track inventory awaiting inspection, quality clearance or returns processing. Prioritise items according to value, urgency and expiry risk."
    ],
    [
      "End-of-life inventory",
      "Identify discontinued products, evaluate remaining inventory and coordinate clearance actions to recover working capital."
    ],
    [
      "Supplier data management",
      "Maintain purchasing prices, minimum order quantities and lead times so replenishment decisions reflect current supplier terms."
    ],
    [
      "Supplier onboarding",
      "Collect documentation, identify missing information and coordinate independent verification of sensitive supplier details."
    ],
    [
      "Invoice reconciliation",
      "Compare purchase orders, goods receipts and supplier invoices. Investigate discrepancies before payment approval."
    ]
  ],
  "exampleTitle": "Prevent stockouts across multiple systems.",
  "exampleLead": "An example of how several agents and business applications can work together to resolve an operational issue.",
  "example": [
    [
      "Detect",
      "Identify an inventory shortage using demand forecasts and available stock."
    ],
    [
      "Investigate",
      "Review incoming purchase orders, supplier confirmations and stock in other warehouses."
    ],
    [
      "Coordinate",
      "Evaluate stock transfers, expedited deliveries and replenishment options."
    ],
    [
      "Approve",
      "Request approval when purchasing commitments exceed authorised limits."
    ],
    [
      "Execute",
      "Update the relevant systems and communicate approved actions."
    ],
    [
      "Monitor",
      "Track execution until the shortage has been addressed."
    ]
  ],
  "processTitle": "Designed around your actual operations.",
  "process": [
    [
      "Discover",
      "Map the process, systems, responsibilities, exceptions and approval requirements."
    ],
    [
      "Implement",
      "Connect systems, configure agents and validate execution against real operational scenarios."
    ],
    [
      "Operate",
      "Monitor performance, investigate failures and refine the automation over time."
    ]
  ],
  "faq": [
    [
      "How is this different from a skilled agent?",
      "A skilled agent can perform individual tasks. Multi-step automation coordinates several activities, decisions and system interactions to achieve a defined operational outcome."
    ],
    [
      "Can we retain control over important decisions?",
      "Yes. Approval thresholds, escalation rules and authorised actions are defined during implementation."
    ],
    [
      "Can you connect to our existing systems?",
      "We assess your ERP, WMS, TMS, communication tools and available interfaces during discovery."
    ],
    [
      "How long does implementation take?",
      "The timeline depends on process complexity, integration requirements and testing. We establish the scope and schedule during discovery."
    ]
  ],
  "finalTitle": "What supply chain process would you delegate entirely?"
};

export default function ServicePage() {
  return <SupplyChainServicePage data={data} />;
}
