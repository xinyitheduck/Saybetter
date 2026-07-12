import { cn } from "@/lib/utils";
import type { SavedPhrase } from "@/lib/phrasebook-storage";

const VERSION_ACCENT: Record<SavedPhrase["version"], string> = {
  Natural: "border-l-[#e63946]",
  Professional: "border-l-[#1d4ed8]",
  Short: "border-l-[#f5b700]",
};

type PhraseCardProps = {
  phrase: SavedPhrase;
  onRemove: (id: string) => void;
};

export function PhraseCard({ phrase, onRemove }: PhraseCardProps) {
  return (
    <article
      className={cn(
        "relative rounded-[20px] border-l-4 bg-white px-3.5 py-3 pl-4 shadow-[4px_5px_0_-2px_rgba(0,0,0,0.06),0_1px_6px_rgba(0,0,0,0.05)] sm:px-5 sm:py-4 sm:pl-5",
        VERSION_ACCENT[phrase.version],
      )}
    >
      <div className="absolute left-3 top-3 h-3 w-3 rounded-full border border-foreground/20 bg-background shadow-inner sm:left-3.5 sm:top-3.5" />

      <div className="pl-4 sm:pl-5">
        <p className="whitespace-pre-wrap break-words font-handwriting text-[0.9375rem] font-normal leading-6 text-foreground sm:text-lg sm:leading-7">
          {phrase.english}
        </p>
        <p className="mt-1.5 whitespace-pre-wrap break-words font-sans text-sm font-normal leading-5 text-foreground/65 sm:text-base sm:leading-6">
          {phrase.chinese}
        </p>
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={() => onRemove(phrase.id)}
            className="font-sans text-xs font-medium text-foreground/40 transition-colors hover:text-foreground/65 hover:-rotate-1"
            aria-label="Remove from phrasebook"
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
