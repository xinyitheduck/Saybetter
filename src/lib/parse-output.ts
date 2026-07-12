export type Parsed = {
  natural: string;
  professional: string;
  short: string;
  why: string;
  phrase: string;
};

export function parseOutput(raw: string): Parsed {
  const sections: Partial<Parsed> = {};
  const cleaned = raw.replace(/\*\*/g, "").replace(/^#+\s*/gm, "");
  const combined =
    /(Natural Version|Professional Version|Short Message Version|Why It Sounds Natural|Useful Phrase)\s*[:：]\s*/gi;
  const parts = cleaned.split(combined);
  for (let i = 1; i < parts.length; i += 2) {
    const key = parts[i].toLowerCase();
    let value = (parts[i + 1] ?? "").trim();
    value = value
      .replace(/^\[+/, "")
      .replace(/\]+$/, "")
      .replace(/^["'"']|["'"']$/g, "")
      .trim();
    if (key.startsWith("natural v")) sections.natural = value;
    else if (key.startsWith("professional")) sections.professional = value;
    else if (key.startsWith("short")) sections.short = value;
    else if (key.startsWith("why")) sections.why = value;
    else if (key.startsWith("useful")) sections.phrase = value;
  }
  return {
    natural: sections.natural || "",
    professional: sections.professional || "",
    short: sections.short || "",
    why: sections.why || "",
    phrase: sections.phrase || "",
  };
}
