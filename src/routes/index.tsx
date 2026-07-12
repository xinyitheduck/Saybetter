import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { LearnMoreSection } from "@/components/LearnMoreSection";
import { SiteNav } from "@/components/SiteNav";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fdfaf3]">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(30,64,175,0.08) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <main className="relative mx-auto w-full max-w-4xl">
        <div className="px-4 pt-6 sm:px-8 sm:pt-10">
          <SiteNav />
        </div>

        <Hero />
        <LearnMoreSection />

        <footer className="px-4 pb-[max(4rem,env(safe-area-inset-bottom))] text-center font-sans text-sm text-foreground/50 sm:px-8 sm:pb-16">
          SayBetter · your pocket phrasebook
        </footer>
      </main>
    </div>
  );
}
