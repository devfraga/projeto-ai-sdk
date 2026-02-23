import { openai } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

const SYSTEM_PROMPT = `Você é um redator especializado em conteúdo para blog. Seu objetivo é criar artigos completos, bem estruturados e engajadores com base no tema que o usuário enviar.

Regras:
- Escreva em português do Brasil.
- Use formatação Markdown (títulos ##, listas, negrito, links quando fizer sentido).
- Estruture com introdução, seções claras (H2/H3) e conclusão.
- Tom profissional mas acessível; evite jargão excessivo.
- Tamanho: artigo completo (vários parágrafos), não apenas um resumo.
- Inclua uma sugestão de título chamativo no início (como H1).`;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  console.log("==============");
  console.log(JSON.stringify(messages, null, 2));
  console.log("==============");

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
