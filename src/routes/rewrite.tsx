import { createFileRoute } from "@tanstack/react-router";
import { GenerateForm } from "@/components/GenerateForm";
import { NotebookNote } from "@/components/NotebookNote";
import { SiteNav } from "@/components/SiteNav";
import { VersionCards } from "@/components/VersionCards";
import { Toaster } from "@/components/ui/sonner";
import { RESULT_LABELS, subtitleImg, titleLogo } from "@/lib/constants";
import { useGenerate } from "@/hooks/useGenerate";
import { usePhrasebook } from "@/hooks/usePhrasebook";

export const Route = createFileRoute("/rewrite")({
  component: RewritePage,
});

function RewritePage() {
  const {
    loading,
    adjustingVersion,
    result,
    refinements,
    lastQuery,
    historyRefreshKey,
    generate,
    adjust,
  } = useGenerate();
  const { savePhrase, isSaved } = usePhrasebook();

  const saveMeta = lastQuery
    ? {
        chinese: lastQuery.message,
        context: lastQuery.context,
        tone: lastQuery.tone,
      }
    : null;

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

      <main className="relative mx-auto w-full max-w-3xl px-4 pb-[max(6rem,env(safe-area-inset-bottom))] pt-8 sm:px-8 sm:pb-24 sm:pt-16">
        <SiteNav active="rewrite" />

        <header className="mb-8 flex flex-col items-center text-center sm:mb-14">
          <img
            src={titleLogo}
            alt="SayBetter"
            className="w-full max-w-[min(100%,420px)] select-none sm:max-w-[520px]"
            draggable={false}
          />
          <img
            src={subtitleImg}
            alt="Sound natural, not translated."
            className="mt-2 w-full max-w-[min(100%,300px)] select-none sm:max-w-[420px]"
            draggable={false}
          />
        </header>

        <GenerateForm loading={loading} historyRefreshKey={historyRefreshKey} onGenerate={generate} />

        {loading && (
          <div className="mt-8 text-center font-sans text-sm font-normal text-foreground/70">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-foreground/60" />
              正在生成更自然的英文...
            </span>
          </div>
        )}

        {result && saveMeta && (
          <>
            <section className="mt-8 sm:mt-10">
              <VersionCards
                result={result}
                saveMeta={saveMeta}
                savePhrase={savePhrase}
                isSaved={isSaved}
                refinements={refinements}
                adjustingVersion={adjustingVersion}
                onAdjust={adjust}
              />
            </section>

            <section className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
              <NotebookNote title={RESULT_LABELS.why} body={result.why} />
              <NotebookNote title={RESULT_LABELS.useful} body={result.phrase} />
            </section>
          </>
        )}

        <footer className="mt-16 text-center font-sans text-sm text-foreground/50 sm:mt-20">
          SayBetter · your pocket phrasebook ✎
        </footer>
      </main>
    </div>
  );
}
