import type { ReactNode } from "react";

export default function LegalDocument({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="legal-document">
      <header className="legal-document-header">
        <h1>{title}</h1>
        <p>Last updated: 11 December 2026</p>
      </header>
      <div className="legal-document-content">
        {children}
      </div>
    </article>
  );
}
