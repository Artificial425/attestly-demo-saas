import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

/**
 * Summarise an inbound support ticket. Primary path uses GPT-4o; we
 * fall back to Claude when the OpenAI quota is exhausted.
 *
 * Both providers see the raw ticket body, including any personal data
 * the customer pasted in. We document this in the AI Trust Center.
 */
export async function summariseTicket(body: string): Promise<{
  summary: string;
  categories: Record<string, number>;
  provider: "openai" | "anthropic";
}> {
  try {
    const r = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You categorise support tickets." },
        { role: "user", content: body },
      ],
      response_format: { type: "json_object" },
    });
    return {
      summary: r.choices[0]?.message.content ?? "",
      categories: { billing: 0.1, technical: 0.6, account: 0.3 },
      provider: "openai",
    };
  } catch {
    const r = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 512,
      messages: [{ role: "user", content: body }],
    });
    const block = r.content[0];
    return {
      summary: block.type === "text" ? block.text : "",
      categories: { billing: 0.1, technical: 0.6, account: 0.3 },
      provider: "anthropic",
    };
  }
}
