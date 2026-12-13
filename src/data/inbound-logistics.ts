export const inboundLogistics = {
  "name": "Inbound Logistics Agent",
  "character": "Ian",
  "portrait": "/ian.png",
  "industry": "Supply Chain",
  "headline": "Keep your inbound logistics on track.",
  "description": "Ian helps you monitor inbound shipments, anticipate delivery delays, coordinate warehouse receiving and ensure goods arrive when your business needs them.",
  "highlights": [
    "Monitor inbound shipments",
    "Anticipate delivery delays",
    "Coordinate warehouse receiving",
    "Follow up with logistics partners"
  ],
  "useCases": [
    {
      "mode": "On demand",
      "title": "Identify shipments at risk",
      "question": "Which inbound shipments are at risk of arriving late this week?",
      "answer": "I've identified four shipments at risk of delay. Two could affect product availability by Friday. I recommend prioritising these shipments with your freight forwarders."
    },
    {
      "mode": "On demand",
      "title": "Coordinate warehouse receiving",
      "question": "Prepare the receiving schedule for next week.",
      "answer": "I've reviewed your expected inbound shipments and warehouse capacity. I've prepared a receiving schedule and identified two potential scheduling conflicts for your review."
    },
    {
      "mode": "Autonomous",
      "title": "Monitor and follow up on shipments",
      "question": "Monitor our inbound shipments and follow up whenever a delivery is delayed.",
      "answer": "I'll monitor shipment milestones, follow up with logistics partners within agreed permissions and alert you when delays could affect your operations."
    }
  ],
  "featureTitle": "Everything you need to keep inbound logistics on track.",
  "featureDescription": "From shipment visibility to warehouse receiving, Ian helps you anticipate disruptions, coordinate logistics partners and maintain a reliable flow of incoming goods.",
  "features": [
    {
      "name": "Plan & coordinate",
      "icon": "analyse",
      "items": [
        [
          "Inbound shipment planning",
          "Review expected shipments and anticipate incoming transportation requirements."
        ],
        [
          "Warehouse receiving",
          "Coordinate expected deliveries with warehouse capacity and receiving schedules."
        ],
        [
          "Transportation optimisation",
          "Compare transportation options based on costs, lead times and operational constraints."
        ]
      ]
    },
    {
      "name": "Monitor & analyse",
      "icon": "monitor",
      "items": [
        [
          "Shipment tracking",
          "Monitor shipment locations, milestones and expected arrival dates."
        ],
        [
          "Shipping documentation",
          "Review shipping documents and identify missing or inconsistent information."
        ],
        [
          "Logistics performance",
          "Analyse transportation costs, delivery reliability and logistics partner performance."
        ]
      ]
    },
    {
      "name": "Anticipate & follow up",
      "icon": "alert",
      "items": [
        [
          "Delay detection",
          "Identify potential shipment delays before they disrupt your operations."
        ],
        [
          "Logistics partner follow-up",
          "Follow up with carriers and freight forwarders within agreed permissions."
        ],
        [
          "Exception management",
          "Recommend corrective actions and escalate disruptions requiring human intervention."
        ]
      ]
    }
  ]
};
