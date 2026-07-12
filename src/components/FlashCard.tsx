import { CopyButton } from "@/components/CopyButton";
import { AdjustButton } from "@/components/AdjustButton";
import { ResultSectionLabel, type ResultLabelTone } from "@/components/ResultSectionLabel";
import { SaveButton } from "@/components/SaveButton";
import { cn } from "@/lib/utils";
import type { Refinement } from "@/lib/adjustments";
import type { PhraseInput } from "@/lib/phrasebook-storage";

/** Flashcard-style card for the three English versions */
export function FlashCard({
  title,
  labelTone,
  body,
  accentClass,
  savePhrase,
  phraseInput,
  isSaved,
  refinement,
  refinementLabel,
  adjustLoading,
  onAdjust,
}: {
  title: string;
  labelTone: ResultLabelTone;
  body: string;
  accentClass: string;
  savePhrase?: (phrase: PhraseInput) => boolean;
  phraseInput?: PhraseInput;
  isSaved?: (phrase: PhraseInput) => boolean;
  refinement?: Refinement | null;
  refinementLabel?: string;
  adjustLoading?: boolean;
  onAdjust?: () => void;
}) {
  const canSave = body && phraseInput && savePhrase && isSaved;
  const refinedPhraseInput =
    refinement && phraseInput
      ? { ...phraseInput, english: refinement.text }
      : undefined;
  const canSaveRefined =
    refinement?.text && refinedPhraseInput && savePhrase && isSaved;
  const hasRefinement = Boolean(refinement?.text);

  return (
    <div
      className={cn(
        "relative rounded-[28px] border-l-4 bg-white p-4 pt-7 shadow-[6px_8px_0_-2px_rgba(0,0,0,0.08),0_2px_10px_rgba(0,0,0,0.06)] sm:p-8 sm:pt-10",
        accentClass,
      )}
    >
      {/* Notebook punch hole */}
      <div className="absolute left-4 top-4 h-3.5 w-3.5 rounded-full border border-foreground/20 bg-background shadow-inner sm:left-5 sm:top-5 sm:h-4 sm:w-4" />

      <div className="mb-3 flex flex-col gap-2.5 pl-6 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pl-8">
        <ResultSectionLabel tone={labelTone}>{title}</ResultSectionLabel>
        {body ? (
          <div className="flex flex-wrap items-center gap-1.5 sm:shrink-0 sm:justify-end">
            {canSave ? (
              <SaveButton
                phrase={phraseInput}
                isSaved={isSaved(phraseInput)}
                onSave={savePhrase}
              />
            ) : null}
            <CopyButton text={body} />
            {onAdjust ? (
              <AdjustButton onClick={onAdjust} loading={adjustLoading} />
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="pl-1">
        {hasRefinement ? (
          <p className="mb-1.5 font-handwriting text-xs font-medium text-foreground/50">
            Original:
          </p>
        ) : null}
        <p
          className={cn(
            "whitespace-pre-wrap break-words font-handwriting text-base font-normal leading-7 sm:text-xl sm:leading-9",
            body ? "text-foreground" : "italic text-muted-foreground/60",
          )}
        >
          {body || "—"}
        </p>
      </div>

      {hasRefinement ? (
        <div className="mt-4 border-t border-dashed border-foreground/15 pt-4 pl-1">
          <p className="mb-2 font-handwriting text-xs font-medium text-foreground/50">
            {refinementLabel ?? refinement?.label}:
          </p>
          <p className="whitespace-pre-wrap break-words font-handwriting text-base font-normal leading-7 text-foreground/90 sm:text-xl sm:leading-9">
            {refinement!.text}
          </p>
          <div className="mt-2.5 flex justify-end gap-1.5">
            {canSaveRefined ? (
              <SaveButton
                phrase={refinedPhraseInput}
                isSaved={isSaved(refinedPhraseInput)}
                onSave={savePhrase}
              />
            ) : null}
            <CopyButton text={refinement!.text} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
