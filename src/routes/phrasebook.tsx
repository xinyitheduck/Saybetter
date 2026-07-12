import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CategorySection } from "@/components/CategorySection";
import { PhraseCard } from "@/components/PhraseCard";
import { SiteNav } from "@/components/SiteNav";
import { Toaster } from "@/components/ui/sonner";
import { phrasebookTitle } from "@/lib/constants";
import {
  groupPhrasesByCategory,
  type PhrasebookCategoryId,
} from "@/lib/phrasebook-categories";
import { usePhrasebook } from "@/hooks/usePhrasebook";

export const Route = createFileRoute("/phrasebook")({
  component: PhrasebookPage,
  head: () => ({
    meta: [{ title: "My Phrasebook — SayBetter" }],
  }),
});

function PhrasebookPage() {
  const { phrases, removePhrase } = usePhrasebook();
  const groupedPhrases = useMemo(() => groupPhrasesByCategory(phrases), [phrases]);
  const [collapsedIds, setCollapsedIds] = useState<Set<PhrasebookCategoryId>>(
    () => new Set(),
  );

  function toggleCategory(id: PhrasebookCategoryId) {
    setCollapsedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fdfaf3]">
      <Toaster position="top-center" />

      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(30,64,175,0.08) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <main className="relative mx-auto w-full max-w-3xl px-4 pb-[max(4rem,env(safe-area-inset-bottom))] pt-8 sm:px-8 sm:pb-16 sm:pt-16">
        <SiteNav active="phrasebook" />

        <header className="mb-8 mt-2 flex flex-col items-center text-center sm:mb-12 sm:mt-6">
          <img
            src={phrasebookTitle}
            alt="My Phrasebook"
            className="w-full max-w-[min(100%,300px)] select-none sm:max-w-[420px]"
            draggable={false}
          />
        </header>

        {phrases.length === 0 ? (
          <section className="rounded-[28px] border-2 border-dashed border-foreground/15 bg-white/80 px-5 py-10 text-center shadow-[6px_8px_0_-2px_rgba(0,0,0,0.05)] sm:px-10 sm:py-14">
            <p className="font-sans text-base font-medium text-foreground/55">
              No saved phrases yet ✎
            </p>
            <p className="mt-3 font-sans text-sm font-normal text-foreground/45">
              Generate a message and tap Save on any version to start your collection.
            </p>
          </section>
        ) : (
          <div className="space-y-8">
            {groupedPhrases.map((section) => (
              <CategorySection
                key={section.id}
                section={section}
                expanded={!collapsedIds.has(section.id)}
                onToggle={() => toggleCategory(section.id)}
              >
                {section.phrases.map((phrase) => (
                  <PhraseCard
                    key={phrase.id}
                    phrase={phrase}
                    onRemove={(id) => {
                      removePhrase(id);
                      toast.success("Removed from phrasebook");
                    }}
                  />
                ))}
              </CategorySection>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
