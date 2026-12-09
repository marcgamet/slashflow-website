export const stockout = {
  name: "Inventory Stockout Agent",
  industry: "Supply Chain",
  headline: "Stay ahead of stockouts.",
  description:
    "Your agent monitors inventory, anticipates stock shortages and alerts your team before they become operational problems. Know what is at risk, why, and what you can do about it.",
  highlights: [
    "Monitor inventory across locations",
    "Anticipate potential stockouts",
    "Identify causes and recommend actions",
    "Alert your team and follow up on risks"
  ],
  useCases: [
    {
      mode: "ON DEMAND",
      title: "Identify upcoming stockouts",
      question: "Which products are at risk of running out in the next 7 days?",
      answer: "I've identified 12 products at risk across two warehouses. Three are critical and could run out within 48 hours. I've ranked them by urgency and included expected delivery dates."
    },
    {
      mode: "ON DEMAND",
      title: "Investigate a stockout risk",
      question: "Why are we at risk of running out of SKU A-104?",
      answer: "Demand has increased by 32%, and your next delivery is expected three days after projected stock depletion. Warehouse B has 180 units available. A stock transfer could cover the gap."
    },
    {
      mode: "AUTONOMOUS",
      title: "Monitor inventory proactively",
      question: "Monitor our inventory and alert me whenever a critical product has less than five days of stock coverage.",
      answer: "Alert: SKU B-208 has reached 4.2 days of stock coverage. No replenishment is expected this week. I've notified the inventory manager and flagged the risk for follow-up."
    }
  ],
  featureTitle: "Everything you need to stay ahead of stockouts.",
  featureDescription:
    "From monitoring inventory across your warehouses to investigating shortages and recommending corrective actions, your agent brings together the information and skills you need to anticipate problems, make better decisions and keep your operations running smoothly.",
  features: [
    {
      name: "Monitor",
      icon: "monitor",
      items: [
        ["Inventory visibility",
         "Monitor stock levels across your products, warehouses and locations. Access a consolidated view without manually checking multiple systems."],
        ["Early stockout detection",
         "Identify products likely to run out based on stock coverage, demand and incoming deliveries."],
        ["Risk prioritisation",
         "Rank stockout risks according to urgency, business impact and your operational priorities."]
      ]
    },
    {
      name: "Analyse",
      icon: "analyse",
      items: [
        ["Stock coverage analysis",
         "Understand how long your available inventory is expected to last, taking into account demand and expected replenishment."],
        ["Root cause identification",
         "Investigate whether risks come from demand changes, delayed deliveries or insufficient replenishment."],
        ["Corrective recommendations",
         "Identify possible actions, such as expediting deliveries or transferring available stock from another warehouse."]
      ]
    },
    {
      name: "Alert & follow up",
      icon: "alert",
      items: [
        ["Proactive alerts",
         "Notify the right people when inventory reaches defined risk thresholds, without waiting for someone to request a report."],
        ["Daily risk reports",
         "Receive a prioritised summary of stockout risks without preparing reports manually."],
        ["Continuous follow-up",
         "Track unresolved risks, reassess their severity and escalate when necessary."]
      ]
    }
  ]
};
