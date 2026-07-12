import type { SearchHistoryEntry } from "@/lib/search-history-storage";

type SearchHistoryProps = {
  entries: SearchHistoryEntry[];
  onSelect: (entry: SearchHistoryEntry) => void;
  onClearAll: () => void;
};

export function SearchHistory({ entries, onSelect, onClearAll }: SearchHistoryProps) {
  if (entries.length === 0) return null;

  return (
    <div className="mt-4 border-t border-dashed border-foreground/15 pt-4">
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <p className="font-sans text-xs font-medium tracking-wide text-foreground/50 uppercase">
          Recent searches
        </p>
        <button
          type="button"
          onClick={onClearAll}
          className="font-sans text-xs font-medium text-foreground/40 transition-colors hover:text-foreground/65"
        >
          Clear all
        </button>
      </div>

      <ul className="space-y-1.5">
        {entries.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              onClick={() => onSelect(entry)}
              className="w-full rounded-xl border border-dashed border-foreground/15 bg-[#fdfaf3]/60 px-3 py-2.5 text-left font-display text-sm leading-snug text-foreground/80 transition-all hover:border-foreground/30 hover:bg-yellow-50/50 hover:text-foreground"
            >
              {entry.text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
