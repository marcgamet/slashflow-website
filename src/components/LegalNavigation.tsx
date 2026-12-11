"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  ["Legal Notice", "/legal/legal-notice"],
  ["Privacy Policy", "/legal/privacy-policy"],
  ["Terms of Use", "/legal/terms-of-service"],
];

export default function LegalNavigation() {
  const pathname = usePathname();

  return (
    <nav className="legal-tabs" aria-label="Legal information">
      {tabs.map(([label, href]) => (
        <Link
          key={href}
          href={href}
          className={pathname === href ? "active" : ""}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
