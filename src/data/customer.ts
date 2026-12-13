export const customer = {
  "name": "Customer Agent",
  "character": "Chloe",
  "portrait": "/chloe.png",
  "industry": "Supply Chain",
  "headline": "Keep your customers informed and satisfied.",
  "description": "Chloe helps you manage customer enquiries, monitor order commitments, provide accurate updates and coordinate the resolution of operational issues.",
  "highlights": [
    "Respond to customer enquiries",
    "Provide accurate order updates",
    "Monitor customer commitments",
    "Coordinate customer issue resolution"
  ],
  "useCases": [
    {
      "mode": "On demand",
      "title": "Provide customer order updates",
      "question": "Can you check the status of customer order SO-10482?",
      "answer": "The order has been dispatched and is expected to arrive on Thursday. I've prepared a customer update including the latest delivery information."
    },
    {
      "mode": "On demand",
      "title": "Investigate customer issues",
      "question": "Why has this customer received only part of their order?",
      "answer": "I've reviewed the order and shipment records. Two items were unavailable when the order was dispatched. I've identified the expected replenishment date and prepared a proposed resolution."
    },
    {
      "mode": "Autonomous",
      "title": "Proactively inform customers",
      "question": "Notify customers whenever their delivery commitment is at risk.",
      "answer": "I'll monitor customer orders, identify potential delays and prepare or send customer updates within your agreed communication policies."
    }
  ],
  "featureTitle": "Everything you need to stay on top of customer commitments.",
  "featureDescription": "From everyday enquiries to complex order exceptions, Chloe helps you deliver a more responsive and reliable customer experience.",
  "features": [
    {
      "name": "Inform & assist",
      "icon": "analyse",
      "items": [
        [
          "Customer enquiries",
          "Respond to operational enquiries using available order and product information."
        ],
        [
          "Order visibility",
          "Retrieve order status, shipment information and expected delivery dates."
        ],
        [
          "Product availability",
          "Provide information about product availability and expected replenishment."
        ]
      ]
    },
    {
      "name": "Coordinate & resolve",
      "icon": "monitor",
      "items": [
        [
          "Order exceptions",
          "Investigate incomplete, delayed or incorrect customer orders."
        ],
        [
          "Issue resolution",
          "Coordinate with relevant operational teams to resolve customer issues."
        ],
        [
          "Customer communication",
          "Prepare and send customer communications within agreed permissions."
        ]
      ]
    },
    {
      "name": "Monitor & follow up",
      "icon": "alert",
      "items": [
        [
          "Customer commitments",
          "Monitor outstanding orders and agreed delivery commitments."
        ],
        [
          "Proactive notifications",
          "Identify issues and proactively inform affected customers."
        ],
        [
          "Service performance",
          "Analyse recurring customer issues and identify improvement opportunities."
        ]
      ]
    }
  ]
};
