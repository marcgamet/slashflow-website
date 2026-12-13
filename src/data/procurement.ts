export const procurement = {
  character: "Parker",
  portrait: "/parker.png",
  name: "Procurement Agent",
  industry: "Supply Chain",
  headline: "Stay in control of your procurement.",
  description: "Parker helps you manage purchasing activities, monitor suppliers, anticipate procurement needs and ensure your orders are delivered on time.",
  highlights: [
    "Identify purchasing requirements",
    "Prepare and manage purchase orders",
    "Monitor supplier performance",
    "Follow up on outstanding orders"
  ],
  useCases: [
    {
      mode: "On demand",
      title: "Identify purchasing requirements",
      question: "What do we need to order this week?",
      answer: "I've identified 12 products requiring replenishment. Three should be prioritised based on current stock levels and supplier lead times."
    },
    {
      mode: "On demand",
      title: "Prepare purchase orders",
      question: "Prepare purchase orders for our replenishment needs.",
      answer: "I've prepared draft purchase orders based on your requirements, preferred suppliers and purchasing conditions. They are ready for your review."
    },
    {
      mode: "Autonomous",
      title: "Follow up with suppliers",
      question: "Monitor outstanding orders and follow up on delays.",
      answer: "I'll monitor delivery commitments, follow up with suppliers and alert you when delays require your attention."
    }
  ],
  featureTitle: "Everything you need to stay in control of procurement.",
  featureDescription: "From identifying purchasing requirements to coordinating with suppliers, Parker helps you streamline procurement and keep your operations running smoothly.",
  features: [
    {
      name: "Plan",
      icon: "analyse",
      items: [
        ["Purchasing requirements", "Identify what needs to be purchased based on operational requirements."],
        ["Supplier selection", "Compare suppliers based on price, availability and lead times."],
        ["Order optimisation", "Recommend purchasing quantities and timing."]
      ]
    },
    {
      name: "Execute",
      icon: "monitor",
      items: [
        ["Purchase order preparation", "Prepare purchase orders for review and approval."],
        ["Purchasing coordination", "Coordinate purchasing activities across your systems."],
        ["Supplier communication", "Prepare and send supplier communications within agreed permissions."]
      ]
    },
    {
      name: "Monitor & follow up",
      icon: "alert",
      items: [
        ["Order tracking", "Monitor outstanding purchase orders and delivery commitments."],
        ["Supplier performance", "Track supplier reliability and delivery performance."],
        ["Proactive follow-up", "Follow up on delays and escalate purchasing issues."]
      ]
    }
  ]
};
