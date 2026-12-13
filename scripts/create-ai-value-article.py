import json
import re
import uuid
from pathlib import Path

title = "6 Questions to Unlock the Real Value of AI in Your Business"

content = """
For business leaders looking to identify where AI can bring value to their organisation, my team at Slash (slash.co) and I use a simple approach based on 6 fundamental questions.

It goes like this.

## 1. What are you constantly worried about?

**AI can give you peace of mind.**

AI can continuously monitor business activities, interpret information from multiple sources, identify emerging risks and alert you when something requires your attention. The value lies in reducing uncertainty, anticipating problems and relieving you of the mental burden of constantly having to monitor things yourself.

For instance:

- Alert you when a supplier’s delivery delay could result in a stockout.
- Notify you when recurring guest complaints reveal an operational issue in your hotel.
- Identify patients who have missed important follow-up appointments and alert the relevant healthcare professionals.

## 2. What makes your everyday work unnecessarily complicated?

**AI can make your everyday work easier.**

AI can remove friction from daily activities by simplifying how you access information, interact with existing IT systems and perform routine actions. This form of system automation does not necessarily change your responsibilities. Instead, it reduces the effort and complexity involved in carrying them out.

For instance:

- Update your CRM by recording a voice message after a client meeting.
- Create a maintenance ticket by photographing a broken piece of equipment.
- Retrieve information from multiple IT systems through a simple conversation.

## 3. Where do you struggle to make informed decisions?

**AI can help you make better decisions.**

AI can help you gather and interpret information, identify patterns, explore alternatives, anticipate consequences and challenge your assumptions. The objective is to enhance your ability to make informed decisions by expanding your analytical capabilities, while preserving your judgement and accountability.

For instance:

- Evaluate hotel room pricing strategies based on demand, occupancy and upcoming events.
- Determine optimal inventory replenishment quantities based on sales forecasts and supplier reliability.
- Assess whether hiring an additional healthcare practitioner makes financial and operational sense.

## 4. What tasks would you like to stop doing yourself?

**You can delegate tasks to AI.**

AI can take responsibility for executing defined pieces of work, either independently or under your supervision, according to established instructions and constraints. Beyond productivity gains, task automation allows you to redirect your time, attention and mental energy towards other activities.

For instance:

- Prepare and publish marketing content across multiple channels.
- Reconcile supplier invoices against purchase orders.
- Prepare clinical session summaries for practitioners to review.

## 5. What processes would you like to delegate entirely?

**You can delegate entire processes to AI.**

AI can coordinate multiple tasks, decisions, people and IT systems to achieve a defined operational objective. Rather than delegating individual tasks, you can delegate the execution and coordination of an entire process, with clearly defined responsibilities, boundaries and conditions for human intervention.

For instance:

- **Patient onboarding:** collect documents, send questionnaires, coordinate appointments and follow up on missing information.
- **Guest complaint management:** understand complaints, coordinate with relevant departments, monitor resolution and follow up with guests.
- **Purchase order management:** process supplier confirmations, update purchase orders, assess stockout risks and coordinate with suppliers.

## 6. What would you love to do but cannot afford or achieve today?

**AI can enable new possibilities.**

AI can change the economics of what your business can achieve by reducing the resources, time and expertise required to develop and deliver new capabilities. This opens opportunities to create new services, improve customer experiences, reach new markets and explore business models that were previously impractical or economically unviable.

For instance:

- Offer every hotel guest a personal concierge that creates and adapts itineraries based on their individual preferences.
- Extend psychological care beyond weekly appointments through personalised therapeutic activities and check-ins, under clinical supervision.
- Provide every retailer you supply with personalised purchasing recommendations, regardless of the size of their business.

## The Six Dimensions of AI Value

There you have it. Six simple questions to explore the potential value AI can bring to your company:

1. What are you constantly worried about?
2. What makes your everyday work unnecessarily complicated?
3. Where do you struggle to make informed decisions?
4. What tasks would you like to stop doing yourself?
5. What processes would you like to delegate entirely?
6. What would you love to do but cannot afford or achieve today?

At Slash, we help businesses explore these possibilities and turn them into practical solutions through Slashflow, our AI department offering, bringing together the people, platform and processes needed to design, deploy and operate AI solutions.

If you’d like to explore what AI could bring to your business, we’d love to have that conversation with you.

Visit [slash.co](https://slash.co/) or [slashflow.slash.co](https://slashflow.slash.co/) and get in touch.
"""

def key():
    return uuid.uuid4().hex[:12]

def make_block(text, style="normal", list_item=None):
    children = []
    mark_defs = []

    parts = re.split(
        r'(\*\*.*?\*\*|\[[^\]]+\]\([^)]+\))',
        text
    )

    for part in parts:
        if not part:
            continue

        marks = []

        if part.startswith("**") and part.endswith("**"):
            part = part[2:-2]
            marks = ["strong"]
        else:
            link = re.fullmatch(r'\[([^\]]+)\]\(([^)]+)\)', part)

            if link:
                link_key = key()

                mark_defs.append({
                    "_key": link_key,
                    "_type": "link",
                    "href": link.group(2)
                })

                part = link.group(1)
                marks = [link_key]

        children.append({
            "_type": "span",
            "_key": key(),
            "text": part,
            "marks": marks
        })

    block = {
        "_type": "block",
        "_key": key(),
        "style": style,
        "markDefs": mark_defs,
        "children": children
    }

    if list_item:
        block["listItem"] = list_item
        block["level"] = 1

    return block

body = []

for line in content.strip().splitlines():
    line = line.strip()

    if not line:
        continue

    if line.startswith("## "):
        body.append(make_block(line[3:], "h2"))

    elif line.startswith("- "):
        body.append(make_block(line[2:], list_item="bullet"))

    elif re.match(r'^\d+\. ', line):
        text = re.sub(r'^\d+\. ', '', line)
        body.append(make_block(text, list_item="number"))

    else:
        body.append(make_block(line))

article = {
    "_id": "drafts.article-six-questions-ai-value",
    "_type": "article",

    "title": title,

    "slug": {
        "_type": "slug",
        "current": "6-questions-to-unlock-the-real-value-of-ai-in-your-business"
    },

    "summary": (
        "Six fundamental questions to help business leaders identify "
        "where AI can simplify operations, improve decision-making, "
        "take on responsibilities and unlock new business opportunities."
    ),

    "industry": "ai-adoption",

    "category": {
        "_type": "reference",
        "_ref": "category-ai-adoption-ai-strategy"
    },

    "contentType": "guide",
    "adoptionStage": "awareness",
    "funnelStage": "awareness",

    "body": body,

    "originalSourceUrl": (
        "https://medium.com/slash-digital/"
        "6-questions-to-unlock-the-real-value-of-ai-in-your-business-94c6836fbb67"
    ),

    "seoTitle": "6 Questions to Unlock the Business Value of AI",

    "seoDescription": (
        "Discover six practical questions to identify where AI can "
        "simplify operations, improve decisions and unlock new "
        "opportunities for your business."
    ),

    "keywords": [
        "AI adoption",
        "AI strategy",
        "business value of AI",
        "AI agents",
        "business automation",
        "AI transformation",
        "AI task delegation",
        "AI process automation"
    ],

    "editorialStatus": "approved",
    "publishedAt": "2026-12-02T00:00:00Z",
    "featured": True
}

author_id = input(
    "Enter the Sanity document ID for Marc Gamet: "
).strip()

if not author_id or author_id.startswith("drafts."):
    raise SystemExit("Please provide a published author document ID.")

article["author"] = {
    "_type": "reference",
    "_ref": author_id
}

Path("scripts/ai-value-article.ndjson").write_text(
    json.dumps(article, ensure_ascii=False) + "\n"
)

print("Article prepared successfully.")
print(f"{len(body)} content blocks created.")
