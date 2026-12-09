import CTA from "./CTA";

const questions = [
  [
    "How do Slashflow agents work?",
    "Slashflow agents combine specialised operational knowledge, AI capabilities and connections to your business systems to assist your teams and execute tasks within defined boundaries."
  ],
  [
    "What is the difference between Assist and Delegate?",
    "Assist allows you to interact with your agents and request tasks on demand. Delegate also enables agents to execute tasks based on schedules, events and predefined conditions."
  ],
  [
    "Do I have access to all agents with my subscription?",
    "Your subscription includes access to all skilled agents available in your selected industry."
  ],
  [
    "Can agents connect to my existing business systems?",
    "Agents are designed to connect to existing business applications through standard or custom integrations. Availability depends on your systems and their integration capabilities."
  ],
  [
    "Can I customise my agents?",
    "Agents can be configured around your operational requirements. Custom agent skills and business process automation are available through the Business offering."
  ],
  [
    "How is my business data protected?",
    "Data protection depends on your configured environment, access permissions and connected systems. Dedicated AI environments and additional security requirements can be explored through our Business offering."
  ],
  [
    "Can I control what my agents are allowed to do?",
    "Agent execution can be governed by permissions, business rules and human approval requirements. Sensitive actions can be restricted or escalated to your team."
  ],
  [
    "What happens if I need help?",
    "Standard support is included in Assist and Delegate. Premium service and support options are available for Business customers."
  ],
  [
    "Are there any additional costs?",
    "Additional credit consumption, custom integrations, custom agent skills and dedicated infrastructure may incur additional charges depending on your requirements."
  ]
];

export default function FAQ() {
  return (
    <section className="section surface">
      <div className="container">
        <div className="center">
          <div className="eyebrow">F.A.Q.</div>
          <h2>Frequently asked questions.</h2>
        </div>

        <div className="faq">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>

        <div className="center">
          <h3>Still have questions?</h3>
          <p>Our team is here to help you get started.</p>
          <CTA />
        </div>
      </div>
    </section>
  );
}
