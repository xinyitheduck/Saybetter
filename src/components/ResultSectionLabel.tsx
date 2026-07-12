import { cn } from "@/lib/utils";

export type ResultLabelTone = "natural" | "professional" | "short" | "neutral";

const LABEL_TONE_CLASS: Record<ResultLabelTone, string> = {
  natural: "text-[#e63946]",
  professional: "text-[#1d4ed8]",
  short: "text-[#ca9a00]",
  neutral: "text-foreground/70",
};

type ResultSectionLabelProps = {
  children: React.ReactNode;
  tone: ResultLabelTone;
};

export function ResultSectionLabel({ children, tone }: ResultSectionLabelProps) {
  return (
    <h3
      className={cn(
        "font-handwriting text-sm font-medium leading-none tracking-tight sm:text-[0.95rem]",
        LABEL_TONE_CLASS[tone],
      )}
    >
      {children}
    </h3>
  );
}
