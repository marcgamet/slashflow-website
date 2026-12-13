export const outboundLogistics = {
  "name": "Outbound Logistic Agent",
  "character": "Owen",
  "portrait": "/owen.png",
  "industry": "Supply Chain",
  "headline": "Keep your deliveries on track.",
  "description": "Owen helps you coordinate outbound shipments, optimise distribution, anticipate delivery disruptions and ensure customer orders arrive on time.",
  "highlights": [
    "Coordinate outbound shipments",
    "Optimise transportation and distribution",
    "Monitor delivery commitments",
    "Anticipate and resolve delivery disruptions"
  ],
  "useCases": [
    {
      "mode": "On demand",
      "title": "Identify deliveries at risk",
      "question": "Which customer orders are at risk of being delivered late?",
      "answer": "I've identified five orders at risk of missing their delivery commitments. Two require immediate attention due to transportation delays. I've prepared alternative delivery options for your review."
    },
    {
      "mode": "On demand",
      "title": "Optimise shipment planning",
      "question": "How can we reduce transportation costs for next week's deliveries?",
      "answer": "I've identified three opportunities to consolidate shipments and an alternative carrier that could reduce transportation costs without compromising delivery commitments."
    },
    {
      "mode": "Autonomous",
      "title": "Monitor outbound deliveries",
      "question": "Monitor all outbound shipments and follow up on delivery issues.",
      "answer": "I'll monitor shipment milestones, follow up with carriers within agreed permissions and alert you whenever a customer delivery commitment is at risk."
    }
  ],
  "featureTitle": "Everything you need to keep your deliveries on track.",
  "featureDescription": "From shipment planning to final delivery, Owen helps you coordinate distribution, optimise transportation costs and maintain reliable delivery commitments.",
  "features": [
    {
      "name": "Plan & optimise",
      "icon": "analyse",
      "items": [
        [
          "Shipment planning",
          "Prepare outbound shipment plans based on customer orders, delivery commitments and operational constraints."
        ],
        [
          "Carrier selection",
          "Compare transportation providers based on costs, reliability, capacity and delivery lead times."
        ],
        [
          "Shipment consolidation",
          "Identify opportunities to consolidate shipments and optimise transportation costs."
        ]
      ]
    },
    {
      "name": "Execute & coordinate",
      "icon": "monitor",
      "items": [
        [
          "Dispatch coordination",
          "Coordinate shipment readiness, warehouse dispatch and carrier collection schedules."
        ],
        [
          "Shipping documentation",
          "Prepare and verify shipping documents and identify missing or inconsistent information."
        ],
        [
          "Carrier coordination",
          "Coordinate transportation activities and communicate with logistics partners within agreed permissions."
        ]
      ]
    },
    {
      "name": "Monitor & follow up",
      "icon": "alert",
      "items": [
        [
          "Delivery tracking",
          "Monitor outbound shipments, delivery milestones and proof of delivery."
        ],
        [
          "Delivery exception management",
          "Identify delays, recommend corrective actions and escalate issues requiring human intervention."
        ],
        [
          "Distribution performance",
          "Analyse transportation costs, on-time delivery rates and carrier performance."
        ]
      ]
    }
  ]
};
