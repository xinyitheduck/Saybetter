import { FlashCard } from "@/components/FlashCard";
import { RESULT_LABELS } from "@/lib/constants";
import { refinementForVersion, type CardVersion, type Refinement } from "@/lib/adjustments";
import type { Parsed } from "@/lib/parse-output";
import type { PhraseInput } from "@/lib/phrasebook-storage";

type SaveMeta = Pick<PhraseInput, "chinese" | "context" | "tone">;

type VersionCardsProps = {
  result: Parsed;
  saveMeta: SaveMeta;
  savePhrase: (phrase: PhraseInput) => boolean;
  isSaved: (phrase: PhraseInput) => boolean;
  refinements?: Partial<Record<CardVersion, Refinement>>;
  adjustingVersion?: CardVersion | null;
  onAdjust?: (version: CardVersion) => void;
};

export function VersionCards({
  result,
  saveMeta,
  savePhrase,
  isSaved,
  refinements,
  adjustingVersion,
  onAdjust,
}: VersionCardsProps) {
  return (
    <div className="min-w-0 space-y-4 sm:space-y-5">
      <FlashCard
        title={RESULT_LABELS.natural}
        labelTone="natural"
        body={result.natural}
        accentClass="border-l-[#e63946]"
        savePhrase={savePhrase}
        isSaved={isSaved}
        refinement={refinements?.natural}
        refinementLabel={refinementForVersion("natural").label}
        adjustLoading={adjustingVersion === "natural"}
        onAdjust={onAdjust ? () => onAdjust("natural") : undefined}
        phraseInput={{
          english: result.natural,
          ...saveMeta,
          version: "Natural",
        }}
      />
      <FlashCard
        title={RESULT_LABELS.professional}
        labelTone="professional"
        body={result.professional}
        accentClass="border-l-[#1d4ed8]"
        savePhrase={savePhrase}
        isSaved={isSaved}
        refinement={refinements?.professional}
        refinementLabel={refinementForVersion("professional").label}
        adjustLoading={adjustingVersion === "professional"}
        onAdjust={onAdjust ? () => onAdjust("professional") : undefined}
        phraseInput={{
          english: result.professional,
          ...saveMeta,
          version: "Professional",
        }}
      />
      <FlashCard
        title={RESULT_LABELS.short}
        labelTone="short"
        body={result.short}
        accentClass="border-l-[#f5b700]"
        savePhrase={savePhrase}
        isSaved={isSaved}
        refinement={refinements?.short}
        refinementLabel={refinementForVersion("short").label}
        adjustLoading={adjustingVersion === "short"}
        onAdjust={onAdjust ? () => onAdjust("short") : undefined}
        phraseInput={{
          english: result.short,
          ...saveMeta,
          version: "Short",
        }}
      />
    </div>
  );
}
