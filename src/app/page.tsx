"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { CornerDownLeftIcon, PenLineIcon, SquareIcon } from "lucide-react";
import { useCallback, useState } from "react";

// O getMessageText serve para pegar só o texto de uma mensagem e juntar num único string
function getMessageText(parts: Array<{ type: string; text?: string }>): string {
  return (parts ?? [])
    .filter(
      (p): p is { type: "text"; text: string } =>
        p.type === "text" && typeof p.text === "string",
    )
    .map((p) => p.text)
    .join("");
}

export default function Home() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, stop } = useChat({
    transport: new DefaultChatTransport({ api: "/api/blog" }),
  });

  const isGenerating = status === "submitted" || status === "streaming";

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const text = input.trim();
      if (!text || isGenerating) return;
      sendMessage({ text });
      setInput("");
    },
    [input, isGenerating, sendMessage],
  );

  return (
    <div className="flex h-dvh w-full flex-col bg-background">
      <header className="flex shrink-0 items-center gap-2 border-b px-4 py-3">
        <PenLineIcon className="size-6 text-primary" />
        <h1 className="font-semibold text-lg">Gerador de conteúdo para blog</h1>
      </header>

      <div className="relative flex flex-1 flex-col overflow-hidden">
        <Conversation>
          <ConversationContent className="gap-6 p-4">
            {messages.length === 0 ? (
              <ConversationEmptyState
                title="Digite o tema do post"
                description="Ex: benefícios do TypeScript, boas práticas de React, introdução a APIs REST. O assistente vai gerar um artigo completo em Markdown."
                icon={<PenLineIcon className="size-10 text-muted-foreground" />}
              />
            ) : (
              messages.map((message) => {
                const text = getMessageText(message.parts ?? []);
                return (
                  <Message key={message.id} from={message.role}>
                    <MessageContent
                      className={
                        message.role === "user"
                          ? "rounded-2xl bg-muted px-4 py-3 text-foreground"
                          : "bg-transparent p-0 text-foreground"
                      }
                    >
                      {message.role === "user" ? (
                        text
                      ) : (
                        <MessageResponse>{text || "…"}</MessageResponse>
                      )}
                    </MessageContent>
                  </Message>
                );
              })
            )}
          </ConversationContent>
          <ConversationScrollButton />
        </Conversation>

        <div className="shrink-0 border-t p-4">
          <form
            className="flex gap-2 rounded-2xl border bg-background p-2 shadow-sm"
            onSubmit={handleSubmit}
          >
            <Textarea
              className="min-h-12 resize-none border-0 px-3 py-3 shadow-none focus-visible:ring-0"
              disabled={isGenerating}
              placeholder="Ex: benefícios do TypeScript para equipes..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button
              aria-label={isGenerating ? "Parar" : "Enviar"}
              className="shrink-0 self-end"
              disabled={!isGenerating && !input.trim()}
              size="icon"
              type={isGenerating ? "button" : "submit"}
              variant={isGenerating ? "outline" : "default"}
              onClick={isGenerating ? stop : undefined}
            >
              {status === "submitted" ? (
                <Spinner />
              ) : isGenerating ? (
                <SquareIcon className="size-4" />
              ) : (
                <CornerDownLeftIcon className="size-4" />
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
