import { ResultSectionLabel } from "@/components/ResultSectionLabel";
import { cn } from "@/lib/utils";

/** Notebook annotation section (no border, with ruled lines) */
export function NotebookNote({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="px-1 py-3 sm:px-4 sm:py-4">
      <div className="mb-2.5">
        <ResultSectionLabel tone="neutral">{title}</ResultSectionLabel>
      </div>
      <div
        className="pt-1 pb-2"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(30,64,175,0.18) 27px, rgba(30,64,175,0.18) 28px)",
          backgroundPosition: "0 6px",
        }}
      >
        <p
          className={cn(
            "break-words font-sans text-sm font-normal leading-6 sm:text-base sm:leading-7",
            body ? "text-foreground/85" : "italic text-muted-foreground/60",
          )}
        >
          {body || "—"}
        </p>
      </div>
    </div>
  );
}
