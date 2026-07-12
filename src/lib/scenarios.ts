import type { PhrasebookCategoryId } from "@/lib/phrasebook-categories";

export type ScenarioId =
  | "friend"
  | "professor"
  | "landlord"
  | "customer-service"
  | "marketplace"
  | "hotel"
  | "airline"
  | "coworker"
  | "neighbor"
  | "doctor";

export type Scenario = {
  id: ScenarioId;
  /** Chinese label shown in the UI */
  label: string;
  /** English scenario name sent to the AI */
  aiContext: string;
  /** Tone/register guidance inferred from this scenario */
  toneHint: string;
  category: PhrasebookCategoryId;
};

export const SCENARIOS: Scenario[] = [
  {
    id: "friend",
    label: "朋友聊天",
    aiContext: "Friend",
    toneHint: "casual, warm, conversational — like texting or talking with a close friend",
    category: "daily-conversation",
  },
  {
    id: "professor",
    label: "老师 / 教授",
    aiContext: "Professor",
    toneHint: "professional but not stiff — respectful student tone, clear and concise",
    category: "school",
  },
  {
    id: "landlord",
    label: "房东 / 公寓",
    aiContext: "Landlord",
    toneHint: "polite, clear, respectful — direct about the issue without sounding like a legal letter",
    category: "housing",
  },
  {
    id: "customer-service",
    label: "客服",
    aiContext: "Customer Service",
    toneHint: "polite and direct — friendly but efficient, gets to the point quickly",
    category: "customer-service",
  },
  {
    id: "marketplace",
    label: "二手交易",
    aiContext: "Marketplace",
    toneHint: "casual negotiation style — friendly, practical, price- and logistics-focused",
    category: "marketplace",
  },
  {
    id: "hotel",
    label: "酒店",
    aiContext: "Hotel",
    toneHint: "polite guest tone — clear requests, appreciative when appropriate",
    category: "travel",
  },
  {
    id: "airline",
    label: "航空 / 机场",
    aiContext: "Airline",
    toneHint: "polite passenger tone — calm, practical, direct about flight issues or requests",
    category: "travel",
  },
  {
    id: "coworker",
    label: "同事 / 工作",
    aiContext: "Coworker / Work",
    toneHint: "professional but natural — clear workplace English, not overly formal or corporate",
    category: "other",
  },
  {
    id: "neighbor",
    label: "邻居 / 室友",
    aiContext: "Neighbor / Roommate",
    toneHint: "friendly and considerate — casual but respectful shared-living tone",
    category: "housing",
  },
  {
    id: "doctor",
    label: "医生 / 诊所",
    aiContext: "Doctor / Clinic",
    toneHint: "polite and clear — calm patient tone, describe symptoms or questions directly",
    category: "other",
  },
];

export const DEFAULT_SCENARIO_ID: ScenarioId = "friend";

const SCENARIO_BY_ID = new Map(SCENARIOS.map((s) => [s.id, s]));
const SCENARIO_BY_LABEL = new Map(SCENARIOS.map((s) => [s.label, s]));

/** Legacy English context values from before the Chinese scenario UI */
const LEGACY_CONTEXT_TO_SCENARIO: Record<string, ScenarioId> = {
  Friend: "friend",
  Professor: "professor",
  Landlord: "landlord",
  "Customer Service": "customer-service",
  Marketplace: "marketplace",
  Hotel: "hotel",
  Airline: "airline",
};

export function getScenario(id: ScenarioId): Scenario {
  return SCENARIO_BY_ID.get(id) ?? SCENARIO_BY_ID.get(DEFAULT_SCENARIO_ID)!;
}

export function resolveScenario(context: string): Scenario | undefined {
  if (SCENARIO_BY_ID.has(context as ScenarioId)) {
    return getScenario(context as ScenarioId);
  }
  if (SCENARIO_BY_LABEL.has(context)) {
    return SCENARIO_BY_LABEL.get(context);
  }
  const legacyId = LEGACY_CONTEXT_TO_SCENARIO[context];
  if (legacyId) return getScenario(legacyId);
  return undefined;
}
