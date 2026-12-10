"use client";

import { useState } from "react";
import logoRegistry from "@/data/integration-logos.json";
import { integrations } from "@/data/integrations";

const categories = [
  "All systems",
  "ERP",
  "Inventory",
  "Warehouse Management",
  "Procurement",
  "Transportation",
  "Shipping & Logistics",
  "E-commerce",
  "Manufacturing",
  "Accounting",
  "CRM",
  "Communication",
  "Documents & Data",
];

function BrandLogo({ name }: { name: string }) {
  const logo = (logoRegistry as Record<string, string>)[name];

  return (
    <div className="integration-logo">
      {logo ? (
        <img
          src={logo}
          alt={`${name} logo`}
          width={52}
          height={52}
        />
      ) : (
        <span className="integration-logo-fallback">
          {name}
        </span>
      )}
    </div>
  );
}

export default function IntegrationCatalogue() {
  const [category, setCategory] = useState("All systems");
  const [search, setSearch] = useState("");

  const filtered = integrations.filter(([name, type]) =>
    (category === "All systems" || category === type) &&
    `${name} ${type}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="integration-catalogue">
      <input
        className="integration-search"
        placeholder="Search integrations..."
        aria-label="Search integrations"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div className="integration-filters">
        {categories.map(item => (
          <button
            key={item}
            aria-pressed={category === item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="integration-count">
        {filtered.length} systems
      </p>

      <div className="integration-grid">
        {filtered.map(([name, type]) => (
          <article className="integration-card" key={name}>
            <BrandLogo name={name} />
            <div>
              <h3>{name}</h3>
              <p>{type}</p>
            </div>
          </article>
        ))}
      </div>

      {!filtered.length && (
        <p className="center">No matching integrations.</p>
      )}
    </div>
  );
}
