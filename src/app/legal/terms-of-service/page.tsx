import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Use | SlashFlow",
  description: "Terms governing the use of the SlashFlow website during its pre-launch phase.",
};

export default function TermsOfServicePage() {
  return (
    <LegalDocument title="Terms of Use">

      <h2>1. Introduction</h2>

      <p>
        These Terms of Use govern access to and use of
        the SlashFlow website, operated by Slash Digital
        Pte. Ltd., a company incorporated in Singapore
        under UEN 201619202C.
      </p>

      <p>
        This website is intended for professional and
        business audiences interested in artificial
        intelligence, operational automation and
        AI-enabled business transformation.
      </p>

      <h2>2. Pre-launch status</h2>

      <p>
        SlashFlow is currently in development and
        pre-launch validation.
      </p>

      <p>
        The AI agents, features, integrations, services
        and capabilities presented on this website
        describe our product vision and proposed offerings.
        Some or all of these capabilities may not yet
        be commercially available.
      </p>

      <p>
        We reserve the right to modify, postpone or
        discontinue proposed features, services and
        launch plans as the product evolves.
      </p>

      <h2>3. Product information and demonstrations</h2>

      <p>
        Product descriptions, illustrations, simulated
        conversations, interface previews and demonstrations
        are intended to communicate the envisioned
        capabilities of SlashFlow.
      </p>

      <p>
        They may be conceptual, illustrative or based
        on prototypes and do not necessarily represent
        currently available functionality.
      </p>

      <p>
        Examples of operational improvements and AI
        capabilities are illustrative and do not constitute
        guarantees of specific business outcomes.
      </p>

      <h2>4. Indicative pricing</h2>

      <p>
        Pricing, subscription plans, usage allowances
        and service descriptions displayed on this
        website are indicative and may be modified
        before commercial launch.
      </p>

      <p>
        They do not constitute a binding commercial
        offer or a commitment to provide services
        at the displayed prices.
      </p>

      <p>
        Final pricing, included capabilities and
        commercial conditions will be communicated
        before any purchase or subscription commitment.
      </p>

      <h2>5. Early-access registration</h2>

      <p>
        Visitors may register their interest in SlashFlow,
        request a demonstration or express interest
        in specific AI agents and services.
      </p>

      <p>
        Submitting an early-access registration or
        expression of interest does not create a purchase
        obligation, subscription agreement or guarantee
        of access to the product.
      </p>

      <p>
        We may contact registered individuals to
        discuss their requirements, invite them to
        participate in product discovery or notify
        them about future availability.
      </p>

      <h2>6. Demonstrations and discovery conversations</h2>

      <p>
        Requests for demonstrations or conversations
        with our team are non-binding and subject
        to availability.
      </p>

      <p>
        Demonstrations may involve prototypes,
        simulated scenarios or conceptual product
        capabilities.
      </p>

      <p>
        Any subsequent pilot project, proof of concept,
        implementation or commercial engagement will
        be subject to separately agreed terms.
      </p>

      <h2>7. Permitted website use</h2>

      <p>
        Visitors may access this website for lawful
        informational and professional purposes.
      </p>

      <p>Visitors must not:</p>

      <ul>
        <li>Use the website for unlawful or fraudulent activities.</li>
        <li>Attempt to gain unauthorised access to our systems.</li>
        <li>Interfere with website security or availability.</li>
        <li>Submit malicious, misleading or unlawfully obtained information.</li>
        <li>Infringe the intellectual property or privacy rights of others.</li>
      </ul>

      <h2>8. Intellectual property</h2>

      <p>
        Unless otherwise indicated, Slash Digital Pte. Ltd.
        owns or licenses the intellectual property
        associated with the SlashFlow website, including
        its branding, designs, content, illustrations
        and product concepts.
      </p>

      <p>
        Accessing this website does not transfer any
        intellectual property rights to visitors.
      </p>

      <p>
        Website materials may not be reproduced,
        modified, distributed or commercially exploited
        without prior written permission, except
        where permitted by applicable law.
      </p>

      <h2>9. Feedback and suggestions</h2>

      <p>
        We welcome voluntary feedback and suggestions
        concerning our proposed products and services.
      </p>

      <p>
        We may use non-confidential feedback to inform
        product development and improve our offerings.
        Personal data contained in feedback will be
        handled in accordance with our Privacy Policy.
      </p>

      <p>
        Visitors should not submit confidential
        business information or proprietary materials
        unless appropriate confidentiality arrangements
        have been agreed in advance.
      </p>

      <h2>10. Website availability and accuracy</h2>

      <p>
        We endeavour to maintain accurate information
        and reasonable website availability.
      </p>

      <p>
        However, we do not guarantee that the website
        will always be available, uninterrupted,
        error-free or up to date.
      </p>

      <p>
        Information presented on this website should
        not be relied upon as a definitive statement
        of future product functionality or commercial
        commitments.
      </p>

      <h2>11. Limitation of liability</h2>

      <p>
        To the extent permitted by applicable law,
        Slash Digital Pte. Ltd. shall not be liable
        for losses resulting from reliance on
        indicative pricing, conceptual demonstrations,
        proposed functionality or anticipated launch plans.
      </p>

      <p>
        Nothing in these Terms excludes or limits
        liability that cannot lawfully be excluded
        or limited.
      </p>

      <h2>12. Privacy and personal data</h2>

      <p>
        Personal data collected through this website
        is handled in accordance with our
        {" "}<a href="/legal/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>13. Future commercial agreements</h2>

      <p>
        Commercial access to SlashFlow, including
        paid subscriptions, AI agent deployment,
        system integrations and managed AI services,
        will be subject to separate commercial terms
        and conditions.
      </p>

      <p>
        These Terms of Use do not constitute a
        subscription agreement, service level agreement
        or commitment to deliver AI services.
      </p>

      <h2>14. Changes to these Terms</h2>

      <p>
        We may update these Terms of Use as our
        website, product and business activities evolve.
        The current version will be published on
        this website.
      </p>

      <h2>15. Governing law and jurisdiction</h2>

      <p>
        These Terms of Use are governed by the
        laws of Singapore.
      </p>

      <p>
        Disputes shall be subject to the jurisdiction
        of the courts of Singapore, without prejudice
        to mandatory rights and laws applicable
        in other jurisdictions.
      </p>

      <h2>16. Contact</h2>

      <p>
        For questions concerning these Terms of Use,
        please contact
        {" "}<a href="mailto:legal@slash.co">legal@slash.co</a>.
      </p>

      <p>
        Slash Digital Pte. Ltd.<br />
        10 Anson Road, #33-04A International Plaza<br />
        Singapore 079903<br />
        UEN: 201619202C
      </p>

    </LegalDocument>
  );
}
