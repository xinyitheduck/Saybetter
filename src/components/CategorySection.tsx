import { cn } from "@/lib/utils";
import type { GroupedPhraseCategory } from "@/lib/phrasebook-categories";

type CategorySectionProps = {
  section: GroupedPhraseCategory;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
};

export function CategorySection({
  section,
  expanded,
  onToggle,
  children,
}: CategorySectionProps) {
  return (
    <section>
      <button
        type="button"
        onClick={onToggle}
        className="group flex w-full items-center gap-2.5 border-b border-dashed border-foreground/20 px-1 pb-2.5 text-left transition-colors hover:border-foreground/35"
        aria-expanded={expanded}
      >
        <span className="text-lg leading-none" aria-hidden>
          {section.emoji}
        </span>
        <h2 className="min-w-0 flex-1 font-sans text-sm font-medium text-foreground sm:text-lg">
          {section.label}{" "}
          <span className="font-sans text-xs font-normal text-foreground/45 sm:text-base">
            ({section.phrases.length})
          </span>
        </h2>
        <span
          className="font-sans text-sm text-foreground/40 transition-transform duration-300 group-hover:text-foreground/60"
          aria-hidden
        >
          {expanded ? "▾" : "▸"}
        </span>
      </button>

      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 pt-3">{children}</div>
        </div>
      </div>
    </section>
  );
}
