import type { SavedPhrase } from "@/lib/phrasebook-storage";
import { resolveScenario } from "@/lib/scenarios";

export type PhrasebookCategoryId =
  | "housing"
  | "travel"
  | "school"
  | "customer-service"
  | "marketplace"
  | "daily-conversation"
  | "other";

export type PhrasebookCategory = {
  id: PhrasebookCategoryId;
  label: string;
  emoji: string;
};

export const PHRASEBOOK_CATEGORIES: PhrasebookCategory[] = [
  { id: "housing", label: "Housing", emoji: "🏠" },
  { id: "travel", label: "Travel", emoji: "✈️" },
  { id: "school", label: "School", emoji: "🎓" },
  { id: "customer-service", label: "Customer Service", emoji: "📞" },
  { id: "marketplace", label: "Marketplace", emoji: "🛒" },
  { id: "daily-conversation", label: "Daily Conversation", emoji: "💬" },
  { id: "other", label: "Other", emoji: "📌" },
];

/** @deprecated Legacy English context keys — kept for older saved phrases */
const LEGACY_CONTEXT_TO_CATEGORY: Record<string, PhrasebookCategoryId> = {
  Landlord: "housing",
  Hotel: "travel",
  Airline: "travel",
  Professor: "school",
  "Customer Service": "customer-service",
  Marketplace: "marketplace",
  Friend: "daily-conversation",
};

export function contextToCategory(context: string): PhrasebookCategoryId {
  const scenario = resolveScenario(context);
  if (scenario) return scenario.category;
  return LEGACY_CONTEXT_TO_CATEGORY[context] ?? "other";
}

export type GroupedPhraseCategory = PhrasebookCategory & {
  phrases: SavedPhrase[];
};

export function groupPhrasesByCategory(phrases: SavedPhrase[]): GroupedPhraseCategory[] {
  const sorted = [...phrases].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  const groups = new Map<PhrasebookCategoryId, SavedPhrase[]>();
  for (const phrase of sorted) {
    const categoryId = contextToCategory(phrase.context);
    const existing = groups.get(categoryId) ?? [];
    existing.push(phrase);
    groups.set(categoryId, existing);
  }

  return PHRASEBOOK_CATEGORIES.filter((category) => groups.has(category.id)).map(
    (category) => ({
      ...category,
      phrases: groups.get(category.id)!,
    }),
  );
}
