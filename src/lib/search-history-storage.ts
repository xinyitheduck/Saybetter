export type SearchHistoryEntry = {
  id: string;
  text: string;
  /** scenarioId — used to restore 使用场景 on reuse */
  context: string;
};

const STORAGE_KEY = "saybetter-search-history";
const MAX_ENTRIES = 20;

function normalizeEntry(raw: unknown): SearchHistoryEntry | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Partial<SearchHistoryEntry>;
  if (
    typeof item.id !== "string" ||
    typeof item.text !== "string" ||
    typeof item.context !== "string"
  ) {
    return null;
  }
  const text = item.text.trim();
  if (!text) return null;
  return { id: item.id, text, context: item.context };
}

export function loadSearchHistory(): SearchHistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeEntry).filter((e): e is SearchHistoryEntry => e !== null);
  } catch {
    return [];
  }
}

function persistSearchHistory(entries: SearchHistoryEntry[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function addSearchHistory(text: string, context: string): SearchHistoryEntry[] {
  const trimmed = text.trim();
  if (!trimmed) return loadSearchHistory();

  const withoutDuplicate = loadSearchHistory().filter((entry) => entry.text !== trimmed);
  const next: SearchHistoryEntry[] = [
    { id: crypto.randomUUID(), text: trimmed, context },
    ...withoutDuplicate,
  ].slice(0, MAX_ENTRIES);

  persistSearchHistory(next);
  return next;
}

export function clearSearchHistory() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
