export const planning = {
  "name": "Planning Agent",
  "character": "Paul",
  "portrait": "/paul.png",
  "industry": "Supply Chain",
  "headline": "Stay one step ahead of demand.",
  "description": "Paul helps you anticipate demand, identify future supply requirements, evaluate planning scenarios and align your supply chain with changing business needs.",
  "highlights": [
    "Forecast future demand",
    "Anticipate supply requirements",
    "Evaluate planning scenarios",
    "Identify future capacity constraints"
  ],
  "useCases": [
    {
      "mode": "On demand",
      "title": "Forecast upcoming demand",
      "question": "What demand should we expect over the next three months?",
      "answer": "Based on historical sales, seasonality and current order trends, I've identified an expected increase in demand across three product categories. I've prepared a forecast highlighting the main assumptions and uncertainties."
    },
    {
      "mode": "On demand",
      "title": "Evaluate planning scenarios",
      "question": "What would happen if demand increased by 20% next month?",
      "answer": "I've simulated the impact on inventory, supplier capacity and replenishment requirements. Four product categories could experience supply constraints. I've prepared alternative planning scenarios."
    },
    {
      "mode": "Autonomous",
      "title": "Monitor demand changes",
      "question": "Monitor demand against our forecasts and alert me when significant deviations occur.",
      "answer": "I'll monitor actual demand against your forecasts, identify significant deviations and recommend planning adjustments when required."
    }
  ],
  "featureTitle": "Everything you need to anticipate and plan ahead.",
  "featureDescription": "From demand forecasting to supply planning, Paul helps you prepare for changing market conditions and make more informed planning decisions.",
  "features": [
    {
      "name": "Forecast",
      "icon": "analyse",
      "items": [
        [
          "Demand forecasting",
          "Forecast future demand using historical sales, seasonality and available business data."
        ],
        [
          "Demand patterns",
          "Identify emerging trends, unusual demand patterns and seasonal fluctuations."
        ],
        [
          "Forecast accuracy",
          "Evaluate forecast performance and identify opportunities for improvement."
        ]
      ]
    },
    {
      "name": "Plan & optimise",
      "icon": "monitor",
      "items": [
        [
          "Supply planning",
          "Translate demand forecasts into future supply requirements."
        ],
        [
          "Scenario planning",
          "Evaluate alternative demand, supply and capacity scenarios."
        ],
        [
          "Capacity planning",
          "Identify potential supplier, production and distribution capacity constraints."
        ]
      ]
    },
    {
      "name": "Monitor & anticipate",
      "icon": "alert",
      "items": [
        [
          "Demand deviations",
          "Monitor actual demand against forecasts and identify significant deviations."
        ],
        [
          "Supply risks",
          "Anticipate future supply shortages and operational constraints."
        ],
        [
          "Planning adjustments",
          "Recommend planning changes as business conditions evolve."
        ]
      ]
    }
  ]
};
