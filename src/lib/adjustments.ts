export type CardVersion = "natural" | "professional" | "short";

export const CARD_VERSION_LABELS: Record<CardVersion, string> = {
  natural: "Natural",
  professional: "Professional",
  short: "Short",
};

export type RefinementType = "more-natural" | "more-polite" | "shorter";

export const CARD_REFINEMENT: Record<
  CardVersion,
  { type: RefinementType; label: string }
> = {
  natural: { type: "more-natural", label: "More Natural" },
  professional: { type: "more-polite", label: "More Polite" },
  short: { type: "shorter", label: "Shorter" },
};

export type Refinement = {
  text: string;
  label: string;
};

export function refinementForVersion(version: CardVersion) {
  return CARD_REFINEMENT[version];
}

export function refinementPrompt(version: CardVersion): string {
  switch (version) {
    case "natural":
      return "More Natural — make it sound more like a native American speaker in everyday conversation.";
    case "professional":
      return "More Polite — make it warmer, more respectful, and appropriate for formal situations.";
    case "short":
      return "Shorter — make it shorter while keeping the meaning clear.";
  }
}
