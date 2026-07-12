import { useState } from "react";
import { Chip } from "@/components/Chip";
import { SearchHistory } from "@/components/SearchHistory";
import { useSearchHistory } from "@/hooks/useSearchHistory";
import {
  DEFAULT_SCENARIO_ID,
  SCENARIOS,
  getScenario,
  type ScenarioId,
} from "@/lib/scenarios";

type GenerateFormProps = {
  loading: boolean;
  historyRefreshKey?: number | null;
  onGenerate: (params: { message: string; scenarioId: ScenarioId }) => void;
};

export function GenerateForm({ loading, historyRefreshKey, onGenerate }: GenerateFormProps) {
  const [message, setMessage] = useState("");
  const [scenarioId, setScenarioId] = useState<ScenarioId>(DEFAULT_SCENARIO_ID);
  const { entries, clearAll } = useSearchHistory(historyRefreshKey);

  function restoreFromHistory(text: string, context: string) {
    setMessage(text);
    const scenario = getScenario(context as ScenarioId);
    setScenarioId(scenario.id);
  }

  return (
    <section className="relative rounded-[28px] border-2 border-foreground/10 bg-white p-4 shadow-[6px_8px_0_-2px_rgba(0,0,0,0.08),0_2px_10px_rgba(0,0,0,0.06)] sm:p-7">
      {/* spiral holes */}
      <div className="absolute left-0 right-0 top-0 flex justify-around px-4 -translate-y-2 sm:px-8">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="h-3 w-3 rounded-full border border-foreground/20 bg-[#fdfaf3] shadow-inner sm:h-4 sm:w-4"
          />
        ))}
      </div>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="输入你想表达的中文..."
        rows={5}
        className="mt-3 w-full resize-none bg-transparent font-display text-base leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 sm:mt-4 sm:text-xl"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(30,64,175,0.15) 31px, rgba(30,64,175,0.15) 32px)",
          lineHeight: "32px",
        }}
      />

      <div className="mt-5 sm:mt-6">
        <div className="mb-2 font-sans text-sm font-medium text-foreground/70">
          <span className="mr-1 inline-block h-2 w-2 rounded-full bg-foreground/70 align-middle" />{" "}
          使用场景
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {SCENARIOS.map((scenario) => (
            <Chip
              key={scenario.id}
              active={scenarioId === scenario.id}
              onClick={() => setScenarioId(scenario.id)}
            >
              {scenario.label}
            </Chip>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onGenerate({ message, scenarioId })}
        disabled={loading}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-foreground bg-foreground px-6 py-3.5 font-sans text-base font-medium text-background shadow-[4px_4px_0_0_rgba(0,0,0,0.85)] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_rgba(0,0,0,0.85)] active:translate-y-0 active:shadow-[2px_2px_0_0_rgba(0,0,0,0.85)] disabled:opacity-60 sm:mt-6 sm:py-4"
      >
        {loading ? "正在生成..." : "生成"}
      </button>

      <SearchHistory
        entries={entries}
        onSelect={(entry) => restoreFromHistory(entry.text, entry.context)}
        onClearAll={clearAll}
      />
    </section>
  );
}
