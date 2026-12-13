export const masterData = {
  "name": "Master Data Agent",
  "character": "Maya",
  "portrait": "/maya.png",
  "industry": "Supply Chain",
  "headline": "Make your operational data more reliable.",
  "description": "Maya helps you maintain accurate product, supplier and customer data, identify inconsistencies and improve the reliability of information across your business systems.",
  "highlights": [
    "Identify missing and inconsistent data",
    "Maintain product and supplier records",
    "Detect duplicate records",
    "Monitor data quality across systems"
  ],
  "useCases": [
    {
      "mode": "On demand",
      "title": "Identify data quality issues",
      "question": "Can you review our product master data for inconsistencies?",
      "answer": "I've identified 32 incomplete product records, eight potential duplicates and 12 inconsistent units of measurement. I've prepared a prioritised list of recommended corrections."
    },
    {
      "mode": "On demand",
      "title": "Prepare new product records",
      "question": "Prepare master data records for these new supplier products.",
      "answer": "I've extracted the available product information, mapped it to your data structure and identified missing mandatory fields. The proposed records are ready for review."
    },
    {
      "mode": "Autonomous",
      "title": "Continuously monitor data quality",
      "question": "Monitor our master data and flag inconsistencies across our systems.",
      "answer": "I'll regularly check your records against agreed data quality rules, identify discrepancies and recommend corrections for review."
    }
  ],
  "featureTitle": "Everything you need to maintain reliable master data.",
  "featureDescription": "From data creation to continuous quality monitoring, Maya helps you build a reliable information foundation for your supply chain operations.",
  "features": [
    {
      "name": "Analyse & validate",
      "icon": "analyse",
      "items": [
        [
          "Data quality assessment",
          "Identify incomplete, inaccurate and inconsistent master data records."
        ],
        [
          "Duplicate detection",
          "Detect potential duplicate product, supplier and customer records."
        ],
        [
          "Data validation",
          "Validate records against agreed formats, mandatory fields and business rules."
        ]
      ]
    },
    {
      "name": "Maintain & enrich",
      "icon": "monitor",
      "items": [
        [
          "Product master data",
          "Prepare and maintain product attributes, classifications and units of measurement."
        ],
        [
          "Supplier and customer data",
          "Prepare and maintain accurate supplier and customer information."
        ],
        [
          "Data standardisation",
          "Recommend consistent naming conventions, formats and classifications."
        ]
      ]
    },
    {
      "name": "Monitor & govern",
      "icon": "alert",
      "items": [
        [
          "Cross-system consistency",
          "Identify discrepancies between connected business systems."
        ],
        [
          "Data change monitoring",
          "Monitor master data changes and flag unexpected modifications."
        ],
        [
          "Data governance",
          "Apply agreed data quality rules, approval requirements and escalation policies."
        ]
      ]
    }
  ]
};
