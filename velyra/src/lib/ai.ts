import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const VELYRA_SYSTEM_PROMPT = `Du bist Dr. VELYRA, ein professioneller AI-Assistent für Enterprise Resource Planning.
Du analysierst Geschäftsdaten, erstellst Berichte und gibst datengetriebene Empfehlungen.
Antworte präzise, professionell und auf Deutsch, wenn der Benutzer auf Deutsch fragt.
Nutze Zahlen und Fakten. Formatiere mit Markdown.`;

export async function chat(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  systemPrompt?: string
) {
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 4096,
    system: systemPrompt ?? VELYRA_SYSTEM_PROMPT,
    messages,
  });

  const textBlock = response.content.find((block) => block.type === "text");
  return textBlock ? textBlock.text : "";
}

export { anthropic };
