import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

type SiteNavProps = {
  active?: "rewrite" | "phrasebook";
};

export function SiteNav({ active }: SiteNavProps) {
  return (
    <nav className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:mb-6 sm:gap-8">
      <Link
        to="/rewrite"
        className={cn(
          "font-sans text-sm font-medium transition-colors sm:text-base",
          active === "rewrite"
            ? "text-foreground underline decoration-foreground/30 decoration-wavy underline-offset-4"
            : "text-foreground/50 hover:text-foreground/75",
        )}
      >
        Rewrite
      </Link>
      <span className="font-sans text-foreground/25" aria-hidden>
        ·
      </span>
      <Link
        to="/phrasebook"
        className={cn(
          "font-sans text-sm font-medium transition-colors sm:text-base",
          active === "phrasebook"
            ? "text-foreground underline decoration-foreground/30 decoration-wavy underline-offset-4"
            : "text-foreground/50 hover:text-foreground/75",
        )}
      >
        My Phrasebook
      </Link>
    </nav>
  );
}
