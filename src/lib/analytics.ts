type AnalyticsValue = string | number | boolean;

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  slashflowAnalyticsEnabled?: boolean;
};

const AGENTS: Record<string, [string, string]> = {
  procurement: ["Parker", "Procurement"],
  "stockout-manager": ["Iris", "Inventory"],
  "inbound-logistics": ["Ian", "Inbound Logistics"],
  "outbound-logistics": ["Owen", "Outbound Logistics"],
  "master-data": ["Maya", "Master Data"],
  customer: ["Chloe", "Customer"],
  returns: ["Rose", "Returns"],
  planning: ["Paul", "Planning"],
};

const SERVICES: Record<string, string> = {
  "ai-department": "AI Department",
  "custom-agents": "Custom Agents",
  "multi-step-automation": "Multi-step Automation",
  "private-ai-environment": "Private AI Environment",
  "local-offline-ai": "Local & Offline AI",
  "eu-ai-act-compliance": "EU AI Act Compliance",
  "premium-support": "Premium Service & Support",
};

export function getPageContext(
  pathname: string
): Record<string, AnalyticsValue> {
  const parts = pathname.split("/").filter(Boolean);
  const context: Record<string, AnalyticsValue> = {
    page_path: pathname,
  };

  const industries: Record<string, string> = {
    "supply-chain": "Supply Chain",
    hospitality: "Hospitality",
    healthcare: "Healthcare",
  };

  if (industries[parts[0]]) {
    context.industry = industries[parts[0]];
  }

  if (parts[1] === "agents" && AGENTS[parts[2]]) {
    const [name, role] = AGENTS[parts[2]];
    context.agent_name = name;
    context.agent_role = role;
  }

  if (SERVICES[parts[1]]) {
    context.service_name = SERVICES[parts[1]];
  }

  if (parts[0] === "article" && parts[1]) {
    context.article_slug = parts[1];
  }

  return context;
}

export function getAgentContext(
  name: string
): Record<string, AnalyticsValue> {
  const agent = Object.values(AGENTS)
    .find(([agentName]) => agentName === name);

  return {
    agent_name: name,
    agent_role: agent?.[1] || "Unknown",
    industry: "Supply Chain",
  };
}

export function trackEvent(
  event: string,
  parameters: Record<string, AnalyticsValue> = {}
) {
  if (typeof window === "undefined") return;

  const analytics = window as AnalyticsWindow;

  if (!analytics.slashflowAnalyticsEnabled) return;
  if (typeof analytics.gtag !== "function") return;

  const pathname = window.location.pathname;

  if (pathname === "/studio" ||
      pathname.startsWith("/studio/")) return;

  analytics.gtag("event", event, {
    ...getPageContext(pathname),
    ...parameters,
  });
}
