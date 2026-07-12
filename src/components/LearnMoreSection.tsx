export function LearnMoreSection() {
  return (
    <section
      id="learn-more"
      className="scroll-mt-8 border-t border-dashed border-foreground/15 px-4 py-12 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-handwriting text-xl font-medium text-foreground sm:text-3xl">
          Your personal English coach
        </h2>
        <p className="mt-3 font-sans text-sm leading-relaxed text-foreground/65 sm:mt-4 sm:text-lg">
          SayBetter is not a traditional translation tool. It helps you express what you
          actually mean — the way a native American speaker would say it in real life.
        </p>

        <ul className="mt-8 space-y-4 text-left">
          {[
            "Pick a real-life scenario — chatting with a friend, emailing a professor, talking to customer service.",
            "Get Natural, Professional, and Short versions — ready to copy, adjust, or save.",
            "Learn why it sounds natural, not just what to say.",
          ].map((item) => (
            <li
              key={item}
              className="rounded-2xl border border-dashed border-foreground/15 bg-white/70 px-4 py-3.5 font-sans text-sm leading-relaxed text-foreground/75 sm:text-base"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
