import { Link } from "@tanstack/react-router";
import { titleLogo } from "@/lib/constants";

export function Hero() {
  return (
    <section className="flex flex-col items-center px-4 pt-12 pb-16 text-center sm:px-8 sm:pt-24 sm:pb-28">
      <div className="hero-fade-in w-full max-w-[min(90vw,680px)]">
        <img
          src={titleLogo}
          alt="SayBetter"
          className="hero-float mx-auto w-full select-none"
          draggable={false}
        />
      </div>

      <h1
        className="hero-fade-in mt-4 max-w-4xl px-1 font-handwriting text-lg font-normal leading-snug text-foreground sm:mt-6 sm:px-0 sm:text-2xl md:whitespace-nowrap md:text-[1.85rem] lg:text-[2rem]"
        style={{ animationDelay: "120ms" }}
      >
        Say what you mean. Naturally in English.
      </h1>

      <p
        className="hero-fade-in mt-2.5 max-w-xl px-1 font-sans text-sm font-normal leading-relaxed text-foreground/60 sm:mt-3.5 sm:px-0 sm:text-lg"
        style={{ animationDelay: "240ms" }}
      >
        Turn your Chinese thoughts into natural American English expressions — not literal
        translations.
      </p>

      <div
        className="hero-fade-in mt-7 flex w-full max-w-xs flex-col items-stretch gap-2.5 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-3"
        style={{ animationDelay: "360ms" }}
      >
        <Link
          to="/rewrite"
          className="inline-flex w-full items-center justify-center rounded-2xl border-2 border-foreground bg-foreground px-8 py-3.5 font-sans text-base font-medium text-background shadow-[4px_4px_0_0_rgba(0,0,0,0.85)] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_rgba(0,0,0,0.85)] active:translate-y-0 active:shadow-[2px_2px_0_0_rgba(0,0,0,0.85)] sm:min-w-[11rem] sm:w-auto"
        >
          Try SayBetter
        </Link>
        <a
          href="#learn-more"
          className="inline-flex w-full items-center justify-center rounded-2xl border-2 border-dashed border-foreground/40 bg-white px-8 py-3.5 font-sans text-base font-medium text-foreground/75 transition-all hover:border-foreground/60 hover:bg-yellow-50/50 hover:text-foreground sm:min-w-[11rem] sm:w-auto"
        >
          Learn more
        </a>
      </div>
    </section>
  );
}
