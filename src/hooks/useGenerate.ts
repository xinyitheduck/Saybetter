import { useState } from "react";
import { toast } from "sonner";
import {
  refinementForVersion,
  type CardVersion,
  type Refinement,
} from "@/lib/adjustments";
import { INFERRED_TONE } from "@/lib/constants";
import { parseOutput, type Parsed } from "@/lib/parse-output";
import { addSearchHistory } from "@/lib/search-history-storage";
import { getScenario, type ScenarioId } from "@/lib/scenarios";

type GenerateParams = {
  message: string;
  scenarioId: ScenarioId;
};

export type LastQuery = {
  message: string;
  scenarioId: ScenarioId;
  /** Chinese label stored for phrasebook */
  context: string;
  tone: string;
};

async function requestGenerate(body: Record<string, unknown>) {
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let data: { content?: string; error?: string } = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { error: text || "Something went wrong. Please try again." };
  }
  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }
  return data.content || "";
}

function cleanRefinedText(raw: string): string {
  return raw
    .replace(/\*\*/g, "")
    .replace(/^["'"']|["'"']$/g, "")
    .trim();
}

export function useGenerate() {
  const [loading, setLoading] = useState(false);
  const [adjustingVersion, setAdjustingVersion] = useState<CardVersion | null>(null);
  const [result, setResult] = useState<Parsed | null>(null);
  const [refinements, setRefinements] = useState<Partial<Record<CardVersion, Refinement>>>({});
  const [lastQuery, setLastQuery] = useState<LastQuery | null>(null);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);

  async function generate({ message, scenarioId }: GenerateParams) {
    if (!message.trim()) {
      toast("请输入你想表达的中文。");
      return;
    }
    const scenario = getScenario(scenarioId);
    setLoading(true);
    setResult(null);
    setRefinements({});
    setLastQuery(null);
    try {
      const content = await requestGenerate({ message, scenarioId });
      setResult(parseOutput(content));
      setLastQuery({
        message: message.trim(),
        scenarioId,
        context: scenario.label,
        tone: INFERRED_TONE,
      });
      addSearchHistory(message.trim(), scenarioId);
      setHistoryRefreshKey((n) => n + 1);
    } catch (err) {
      console.error("[SayBetter] generate failed", err);
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function adjust(version: CardVersion) {
    if (!lastQuery || !result) return;

    const currentEnglish = result[version];
    if (!currentEnglish) return;

    const { label } = refinementForVersion(version);
    setAdjustingVersion(version);
    try {
      const content = await requestGenerate({
        message: lastQuery.message,
        scenarioId: lastQuery.scenarioId,
        refine: {
          cardVersion: version,
          currentEnglish,
        },
      });
      const refined = cleanRefinedText(content);
      if (!refined) {
        toast.error("Could not refine this phrase. Please try again.");
        return;
      }
      setRefinements((current) => ({
        ...current,
        [version]: { text: refined, label },
      }));
    } catch (err) {
      console.error("[SayBetter] adjust failed", err);
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setAdjustingVersion(null);
    }
  }

  return {
    loading,
    adjustingVersion,
    result,
    refinements,
    lastQuery,
    historyRefreshKey,
    generate,
    adjust,
  };
}
