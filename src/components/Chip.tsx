import { cn } from "@/lib/utils";

export function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border-2 px-3 py-1.5 font-sans text-xs font-medium transition-all sm:px-4 sm:text-sm",
        active
          ? "border-foreground bg-foreground text-background -rotate-2"
          : "border-foreground/40 border-dashed bg-white text-foreground/70 hover:border-foreground hover:text-foreground hover:rotate-1",
      )}
    >
      {children}
    </button>
  );
}
