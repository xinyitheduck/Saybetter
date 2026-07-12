export type PhraseVersion = "Natural" | "Professional" | "Short";

/** Core saved phrase — extensible for future category/filter features */
export type SavedPhrase = {
  id: string;
  english: string;
  chinese: string;
  context: string;
  tone: string;
  version: PhraseVersion;
  createdAt: string;
  /** Reserved for future category grouping */
  category?: string;
  /** Reserved for future tag-based filtering */
  tags?: string[];
};

export type PhraseInput = Omit<SavedPhrase, "id" | "createdAt" | "category" | "tags">;

const STORAGE_KEY = "saybetter-phrasebook";

function isPhraseVersion(value: unknown): value is PhraseVersion {
  return value === "Natural" || value === "Professional" || value === "Short";
}

function normalizePhrase(raw: unknown): SavedPhrase | null {
  if (!raw || typeof raw !== "object") return null;
  const item = raw as Partial<SavedPhrase>;
  if (
    typeof item.id !== "string" ||
    typeof item.english !== "string" ||
    typeof item.chinese !== "string" ||
    typeof item.context !== "string" ||
    typeof item.tone !== "string" ||
    typeof item.createdAt !== "string" ||
    !isPhraseVersion(item.version)
  ) {
    return null;
  }

  const phrase: SavedPhrase = {
    id: item.id,
    english: item.english,
    chinese: item.chinese,
    context: item.context,
    tone: item.tone,
    version: item.version,
    createdAt: item.createdAt,
  };

  if (typeof item.category === "string") phrase.category = item.category;
  if (Array.isArray(item.tags)) {
    phrase.tags = item.tags.filter((tag): tag is string => typeof tag === "string");
  }

  return phrase;
}

export function loadPhrases(): SavedPhrase[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizePhrase).filter((p): p is SavedPhrase => p !== null);
  } catch {
    return [];
  }
}

export function persistPhrases(phrases: SavedPhrase[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(phrases));
}

export function phraseFingerprint(phrase: PhraseInput | SavedPhrase) {
  return [
    phrase.english.trim(),
    phrase.chinese.trim(),
    phrase.context,
    phrase.tone,
    phrase.version,
  ].join("\0");
}

export function isDuplicatePhrase(phrases: SavedPhrase[], input: PhraseInput) {
  const fingerprint = phraseFingerprint(input);
  return phrases.some((phrase) => phraseFingerprint(phrase) === fingerprint);
}

export function createPhrase(input: PhraseInput): SavedPhrase {
  return {
    id: crypto.randomUUID(),
    english: input.english.trim(),
    chinese: input.chinese.trim(),
    context: input.context,
    tone: input.tone,
    version: input.version,
    createdAt: new Date().toISOString(),
  };
}
