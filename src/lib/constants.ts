export { SCENARIOS, DEFAULT_SCENARIO_ID, getScenario, resolveScenario } from "@/lib/scenarios";
export type { Scenario, ScenarioId } from "@/lib/scenarios";

export const RESULT_LABELS = {
  natural: "Natural",
  professional: "Professional",
  short: "Short",
  why: "Why It Sounds Natural?",
  useful: "Useful Phrase",
} as const;

/** Stored on saved phrases when tone is inferred from scenario (no user selection) */
export const INFERRED_TONE = "auto";

export const titleLogo = "/main-title.png";
export const subtitleImg = "/subtitle.png";
export const phrasebookTitle = "/phrasebook-title.png";
