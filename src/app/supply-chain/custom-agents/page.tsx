import type { Metadata } from "next";

import SupplyChainServicePage from "@/components/SupplyChainServicePage";

export const metadata: Metadata = {
  title: "Custom Agents | SlashFlow",
  description: "Turn your business expertise, operational policies and ways of working into specialised AI capabilities.",
};

const data = {
  "slug": "custom-agents",
  "name": "Custom Agents",
  "headline": "AI agents that understand how you work.",
  "lead": "Every business has its own expertise, methodologies and ways of working. We develop custom AI agents that understand your business, apply your knowledge and progressively become more capable through experience and feedback.",
  "diagram": [
    "Industry expertise",
    "Your business rules",
    "Operational data",
    "Agent skills",
    "Evaluation",
    "Continuous feedback"
  ],
  "diagramTitle": "Your custom AI agent",
  "eyebrow": "BUILT AROUND YOUR BUSINESS",
  "sectionTitle": "Your expertise. Your way of working.",
  "sectionLead": "Rather than adapting your business to generic AI capabilities, we develop AI agents that reflect the knowledge, practices and requirements that make your business unique.",
  "capabilities": [
    [
      "Custom operational skills",
      "Develop specialised skills that enable your AI agents to perform tasks specific to your business and its operations."
    ],
    [
      "Industry expertise",
      "Incorporate specialised knowledge, terminology, methodologies and best practices relevant to your industry."
    ],
    [
      "Business-specific policies",
      "Ensure your agents understand and follow your internal policies, procedures, approval rules and operational constraints."
    ],
    [
      "Your systems and data",
      "Connect your agents to the applications, information and tools they need to operate within your existing technology environment."
    ],
    [
      "Decision-making methodologies",
      "Translate the experience and reasoning of your experts into capabilities that help agents assess situations and make informed decisions."
    ],
    [
      "Continuous improvement",
      "Progressively improve your agents through operational experience, evaluation and validated feedback from your teams."
    ]
  ],
  "exampleTitle": "From human expertise to AI capabilities.",
  "exampleLead": "Imagine an AI agent that can apply the knowledge of your most experienced employees, follow your internal practices and progressively take on more responsibilities.",
  "example": [
    [
      "Understand the context",
      "Access relevant business information and understand the circumstances surrounding each task."
    ],
    [
      "Apply your expertise",
      "Use the knowledge and methodologies provided by your subject matter experts."
    ],
    [
      "Evaluate the situation",
      "Identify relevant factors, assess alternatives and anticipate potential consequences."
    ],
    [
      "Make informed decisions",
      "Recommend appropriate actions based on your business objectives and established practices."
    ],
    [
      "Execute responsibly",
      "Carry out authorised tasks and seek human approval whenever required."
    ],
    [
      "Improve through feedback",
      "Incorporate validated feedback and operational outcomes to improve future performance."
    ]
  ],
  "processTitle": "How we develop your custom agents.",
  "process": [
    [
      "Capture",
      "We work with your teams and subject matter experts to understand their knowledge, responsibilities, methodologies and ways of working."
    ],
    [
      "Develop",
      "We translate this expertise into specialised agent skills, integrate the necessary systems and evaluate performance against real business scenarios."
    ],
    [
      "Reinforce",
      "We collect feedback, evaluate outcomes and continuously refine your agents to make them more capable, reliable and relevant to your business."
    ]
  ],
  "faq": [
    [
      "Can we customise an existing AI agent?",
      "Yes. We can extend existing SlashFlow agents with additional skills, business-specific knowledge and custom integrations."
    ],
    [
      "Can we develop an entirely new AI agent?",
      "Yes. We can develop specialised agents around responsibilities and operational requirements unique to your business."
    ],
    [
      "How do you capture our internal expertise?",
      "We work directly with your subject matter experts, review relevant documentation and explore real operational scenarios to understand how knowledge is applied in practice."
    ],
    [
      "Can our agents connect to our existing systems?",
      "Yes. We develop integrations based on your existing applications, available interfaces and security requirements."
    ],
    [
      "Can we control what our agents are allowed to do?",
      "Yes. We define execution boundaries, access permissions and human approval requirements based on your business policies."
    ],
    [
      "Will our agents improve over time?",
      "Yes. Through structured evaluation, validated feedback and ongoing development, we progressively improve their skills and capabilities."
    ]
  ],
  "finalTitle": "Turn your business expertise into AI capabilities."
};

export default function ServicePage() {
  return <SupplyChainServicePage data={data} />;
}
