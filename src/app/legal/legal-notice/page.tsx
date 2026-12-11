import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Legal Notice | SlashFlow",
  description: "Legal information about SlashFlow and its website operator.",
};

export default function LegalNoticePage() {
  return (
    <LegalDocument title="Legal Notice">

      <h2>1. Website operator</h2>

      <p>
        SlashFlow is developed and operated by Slash Digital Pte. Ltd.,
        a company incorporated in Singapore.
      </p>

      <div className="legal-company-details">
        <p><strong>Company:</strong> Slash Digital Pte. Ltd.</p>
        <p><strong>Registration number (UEN):</strong> 201619202C</p>
        <p><strong>Registered address:</strong> 10 Anson Road,
          #33-04A International Plaza, Singapore 079903.</p>
        <p><strong>Email:</strong> <a href="mailto:legal@slash.co">
          legal@slash.co</a></p>
        <p><strong>Corporate website:</strong> <a href="https://slash.co"
          target="_blank" rel="noopener noreferrer">slash.co</a></p>
      </div>

      <h2>2. Purpose of the website</h2>

      <p>
        SlashFlow is an initiative by Slash Digital Pte. Ltd. focused
        on specialised artificial intelligence agents, business process
        automation and managed AI capabilities.
      </p>

      <p>
        SlashFlow is currently in development and pre-launch validation.
        This website presents our product vision, planned capabilities
        and proposed commercial offerings. Features, AI agents, pricing
        and service descriptions are indicative and may evolve before
        commercial availability.
      </p>

      <h2>3. Hosting</h2>

      <p>
        Amazon Web Services (AWS) is our designated cloud
        infrastructure provider.
      </p>

      <h2>4. Intellectual property</h2>

      <p>
        Unless otherwise indicated, the content, branding, designs,
        illustrations, software and other materials published on this
        website are owned by or licensed to Slash Digital Pte. Ltd.
      </p>

      <p>
        These materials may not be reproduced, distributed, modified
        or commercially exploited without prior written permission,
        except where permitted by applicable law.
      </p>

      <h2>5. Website information</h2>

      <p>
        We endeavour to provide accurate and relevant information.
        However, the content of this website is provided for
        informational purposes and may be updated without notice.
      </p>

      <p>
        Product descriptions, illustrations and demonstrations may
        represent planned or conceptual functionality rather than
        currently available services.
      </p>

      <h2>6. External links</h2>

      <p>
        This website may contain links to third-party websites.
        Slash Digital Pte. Ltd. is not responsible for the content
        or privacy practices of those websites.
      </p>

      <h2>7. Personal data</h2>

      <p>
        Information concerning the collection and processing of
        personal data is available in our
        {" "}<a href="/legal/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>8. Applicable law</h2>

      <p>
        This Legal Notice is governed by the laws of Singapore,
        without prejudice to mandatory laws applicable in other
        jurisdictions.
      </p>

      <h2>9. Contact</h2>

      <p>
        For legal enquiries or questions concerning this website,
        please contact
        {" "}<a href="mailto:legal@slash.co">legal@slash.co</a>.
      </p>

    </LegalDocument>
  );
}
