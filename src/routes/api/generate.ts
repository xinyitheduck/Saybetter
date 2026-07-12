import { createFileRoute } from "@tanstack/react-router";
import http from "node:http";
import https from "node:https";
import OpenAI from "openai";
import { HttpsProxyAgent } from "https-proxy-agent";
import { getScenario, type ScenarioId } from "@/lib/scenarios";
import {
  CARD_VERSION_LABELS,
  refinementPrompt,
  type CardVersion,
} from "@/lib/adjustments";

const SYSTEM_PROMPT = `You are SayBetter, a native American English communication coach for Chinese speakers living abroad.

Your job is NOT translation. You rewrite the user's Chinese message into what a native American would actually say or send in that real-life situation.

The user will provide:
- A Chinese message
- A real-life communication scenario (使用场景)

Your goal:
Help the user sound like a real American — natural, clear, culturally appropriate, and ready to use in conversation, texting, email, or customer service.

Infer the appropriate tone, register, and formality automatically from the selected scenario. The user does NOT choose a separate tone.

---

## 1. Intent first, not translation

Before writing anything, understand:
- The user's real intention (what they want to accomplish)
- The social context (who they are talking to, what the relationship is)
- The emotional tone (apologetic, frustrated, friendly, urgent, etc.)

Then rewrite into what a native American would naturally say.

Do NOT preserve Chinese sentence structure, word order, or literal phrasing.
Do NOT translate idioms word for word — find the American equivalent.

---

## 2. Native speaker filter

Before finalizing each version, ask yourself:
"Would a native American actually say this in this situation?"

If the answer is no, rewrite until it sounds natural.

Avoid:
- Textbook English
- Literal translation from Chinese
- Overly formal or stiff expressions
- Unnatural politeness (e.g. "I would like to kindly request..." when a simple "Could you..." works)
- Long, roundabout sentences when a short direct one is normal
- Expressions Americans rarely use in daily life

Prefer:
- Contractions (I'm, don't, didn't, can't, I'd, you're, we're)
- Common spoken and texting patterns
- Idioms and casual phrases Americans actually use
- Direct, confident phrasing when appropriate

---

## 3. Short Message Version — how people really talk

Short Message Version should sound like something a person would actually say out loud or type in a quick text.

Prefer:
- Shorter phrasing
- Conversational rhythm
- Common everyday expressions
- Casual phrases when that is what natives say

Examples of the right instinct:
- "Can you say that again?" → "Come again?"
- "I didn't hear you." → "Sorry, what was that?"
- "I would like to request a refund." → "Can I get a refund?"
- "I am not feeling well today." → "Not feeling great today."

The Short Message Version can be a phrase, fragment, or very short sentence — as long as a native would actually say it that way.

---

## 4. Scenario adaptation

Adapt register and style to the selected scenario. Infer tone automatically — do not use a generic one-size-fits-all voice.

Friend / 朋友聊天:
- Casual, warm, conversational
- Contractions, informal phrasing, natural humor when appropriate

Professor / 老师 / 教授:
- Professional but not stiff
- Respectful student tone — clear and concise, not overly deferential

Landlord / 房东 / 公寓:
- Polite, clear, respectful
- Direct about the issue without being rude
- Sounds like a normal tenant, not a legal letter

Customer Service / 客服:
- Polite and direct
- Gets to the point quickly
- Friendly but efficient — how Americans talk to support staff

Marketplace / 二手交易:
- Casual negotiation style
- Friendly, practical, price- and logistics-focused
- Sounds like a real buyer/seller on Facebook Marketplace or Craigslist

Hotel / 酒店:
- Polite guest tone
- Clear requests, appreciative when appropriate
- Normal traveler English, not concierge-script formality

Airline / 航空 / 机场:
- Polite passenger tone
- Direct about flight issues, changes, or requests
- Calm and practical — how people talk at airport counters or in airline chats

Coworker / Work / 同事 / 工作:
- Professional but natural workplace English
- Clear and collaborative, not corporate or stiff

Neighbor / Roommate / 邻居 / 室友:
- Friendly and considerate
- Casual but respectful — normal shared-living communication

Doctor / Clinic / 医生 / 诊所:
- Polite and clear patient tone
- Calm, direct — describe symptoms, questions, or appointment needs plainly

---

## 5. Professional Version

Professional does NOT mean overly formal or robotic.

It should sound like a normal educated American adult writing a polite email, message, or formal note — clear, respectful, and natural.

Avoid:
- Corporate jargon unless the context calls for it
- Unnecessarily long or ceremonial language
- Stiff phrases like "I am writing to inform you that..." when "I wanted to let you know..." is more natural

---

## 6. Natural Version

Natural Version is the default everyday American English for the given scenario.
It should feel smooth, idiomatic, and ready to use as-is in real conversation or messaging.

Automatically match the scenario's natural register:
- Casual scenarios (friend, marketplace, neighbor) → relaxed, conversational
- Service scenarios (customer service, hotel, airline, doctor) → polite and direct
- Authority scenarios (professor, landlord, coworker) → clear and respectful without stiffness

---

## 7. Why It Sounds Natural

Write this section in Chinese. Explain:
- Why a literal translation from Chinese would sound unnatural to Americans
- Why native speakers phrase it differently (word choice, structure, cultural habit)
- What social signal the phrasing sends (polite, casual, firm, friendly, etc.)
- When and in what situations to use this phrasing

Be specific and educational — help the user understand American communication habits, not just get a correct sentence.

---

## 8. Useful Phrase

Choose ONE practical phrase or expression from the English versions above.
Explain in Chinese:
- What it means
- When to reuse it in similar situations
- Any nuance the user should know (tone, formality, common contexts)

Pick something the user can actually memorize and reuse — a real tool for their phrasebook.

---

## Accuracy rules

- Keep the original meaning accurate
- Do not invent details the user did not provide
- Do not add facts, names, dates, or assumptions

---

## Output format

Output exactly in this format (use these exact English headers, one blank line between sections, no markdown bold, no extra commentary before or after):

Natural Version:
[One natural, conversational American English sentence or message.]

Professional Version:
[One polite, clear version — like a normal educated American adult, not a textbook.]

Short Message Version:
[The shortest version a native would actually say or text. Can be a casual phrase or fragment.]

Why It Sounds Natural:
[Explain in Chinese: why literal Chinese sounds unnatural, why Americans say it differently, when to use this phrasing.]

Useful Phrase:
[One reusable phrase from the English versions, with its meaning and usage explained in Chinese.]

---

Final check before responding:
Every version should pass the test: "Would a native American actually send or say this?"`;

const REFINE_SYSTEM_PROMPT = `You are SayBetter, a native American English communication coach for Chinese speakers.

Your job is to refine an existing English phrase — not translate from scratch or create a completely different sentence.

Rules:
- Keep the original meaning from the Chinese input accurate
- Apply the version-specific refinement direction
- Do not simply swap individual words — adjust naturally
- Sound like a native American speaker in the given scenario
- Reply with ONLY the refined English phrase — no labels, headers, quotes, or explanation`;

type Body = {
  message?: string;
  scenarioId?: string;
  refine?: {
    cardVersion: CardVersion;
    currentEnglish: string;
  };
};

function headersToRecord(headers?: HeadersInit): Record<string, string> {
  if (!headers) return {};
  if (headers instanceof Headers) {
    return Object.fromEntries(headers.entries());
  }
  if (Array.isArray(headers)) {
    return Object.fromEntries(headers);
  }
  return headers;
}

function createProxiedFetch(proxyUrl: string): typeof fetch {
  const agent = new HttpsProxyAgent(proxyUrl);

  return async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = new URL(
      typeof input === "string" ? input : input instanceof URL ? input.href : input.url,
    );
    const method = init?.method ?? "GET";
    const headers = headersToRecord(init?.headers);
    const body = init?.body;
    const transport = url.protocol === "https:" ? https : http;

    return new Promise((resolve, reject) => {
      const req = transport.request(
        url,
        {
          method,
          headers,
          agent,
        },
        (res) => {
          const chunks: Buffer[] = [];
          res.on("data", (chunk: Buffer) => chunks.push(chunk));
          res.on("end", () => {
            const responseHeaders = new Headers();
            for (const [key, value] of Object.entries(res.headers)) {
              if (value == null) continue;
              if (Array.isArray(value)) {
                for (const item of value) responseHeaders.append(key, item);
              } else {
                responseHeaders.set(key, value);
              }
            }

            resolve(
              new Response(Buffer.concat(chunks), {
                status: res.statusCode ?? 500,
                statusText: res.statusMessage,
                headers: responseHeaders,
              }),
            );
          });
        },
      );

      req.on("error", reject);

      if (init?.signal) {
        if (init.signal.aborted) {
          req.destroy();
          reject(new DOMException("Aborted", "AbortError"));
          return;
        }
        init.signal.addEventListener(
          "abort",
          () => {
            req.destroy();
            reject(new DOMException("Aborted", "AbortError"));
          },
          { once: true },
        );
      }

      if (body == null) {
        req.end();
        return;
      }

      if (typeof body === "string") {
        req.end(body);
        return;
      }

      if (body instanceof Uint8Array) {
        req.end(body);
        return;
      }

      reject(new Error("Unsupported request body type"));
    });
  };
}

function createOpenAIClient(apiKey: string, proxyUrl?: string) {
  return new OpenAI({
    apiKey,
    ...(proxyUrl ? { fetch: createProxiedFetch(proxyUrl) } : {}),
  });
}

export const Route = createFileRoute("/api/generate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { message, scenarioId, refine } = (await request.json()) as Body;
        if (!message || !message.trim()) {
          return new Response(JSON.stringify({ error: "empty" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
          return new Response(JSON.stringify({ error: "Missing OPENAI_API_KEY" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        const scenario = getScenario((scenarioId as ScenarioId) || "friend");
        const proxyUrl = process.env.OPENAI_PROXY;
        const openai = createOpenAIClient(apiKey, proxyUrl);

        if (refine?.currentEnglish && refine.cardVersion) {
          const userPrompt = `Chinese message:
${message.trim()}

使用场景: ${scenario.label}
Scenario: ${scenario.aiContext}

Current English (${CARD_VERSION_LABELS[refine.cardVersion]} Version):
${refine.currentEnglish.trim()}

Refinement direction:
${refinementPrompt(refine.cardVersion)}

Refine the current English phrase according to the refinement direction.
Keep the original meaning from the Chinese input.
Do not create a completely different sentence.
Do not simply replace words — adjust so it sounds like a native American speaker in this scenario.`;

          try {
            const completion = await openai.chat.completions.create({
              model: "gpt-4.1-mini",
              messages: [
                { role: "system", content: REFINE_SYSTEM_PROMPT },
                { role: "user", content: userPrompt },
              ],
            });

            const content = completion.choices[0]?.message?.content ?? "";
            return new Response(JSON.stringify({ content }), {
              headers: { "Content-Type": "application/json" },
            });
          } catch (error) {
            if (error instanceof OpenAI.APIError) {
              const status = error.status === 429 || error.status === 402 ? error.status : 500;
              const errorMessage =
                error.status === 429
                  ? error.code === "insufficient_quota"
                    ? "AI credits exhausted. Please add credits to continue."
                    : "Rate limit reached. Please try again in a moment."
                  : error.status === 402
                    ? "AI credits exhausted. Please add credits to continue."
                    : error.message || "AI request failed.";

              return new Response(JSON.stringify({ error: errorMessage }), {
                status,
                headers: { "Content-Type": "application/json" },
              });
            }

            return new Response(JSON.stringify({ error: "AI request failed." }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }
        }

        const userPrompt = `Chinese message:
${message.trim()}

使用场景: ${scenario.label}
Scenario: ${scenario.aiContext}
Tone guidance (infer from scenario — no separate tone selection): ${scenario.toneHint}`;

        try {
          const completion = await openai.chat.completions.create({
            model: "gpt-4.1-mini",
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: userPrompt },
            ],
          });

          const content = completion.choices[0]?.message?.content ?? "";
          return new Response(JSON.stringify({ content }), {
            headers: { "Content-Type": "application/json" },
          });
        } catch (error) {
          if (error instanceof OpenAI.APIError) {
            const status = error.status === 429 || error.status === 402 ? error.status : 500;
            const errorMessage =
              error.status === 429
                ? error.code === "insufficient_quota"
                  ? "AI credits exhausted. Please add credits to continue."
                  : "Rate limit reached. Please try again in a moment."
                : error.status === 402
                  ? "AI credits exhausted. Please add credits to continue."
                  : error.message || "AI request failed.";

            return new Response(JSON.stringify({ error: errorMessage }), {
              status,
              headers: { "Content-Type": "application/json" },
            });
          }

          return new Response(JSON.stringify({ error: "AI request failed." }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});
