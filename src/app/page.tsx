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
import { Textarea } from "@/components/ui/textarea";
import { CornerDownLeftIcon, PenLineIcon, SquareIcon } from "lucide-react";
import { useCallback, useState } from "react";

function getMessageText(parts: Array<{ type: string; text?: string }>): string {
  return (parts ?? [])
    .filter(
      (p): p is { type: "string"; text: string } =>
        p.type === "text" && typeof p.text === "string",
    )
    .map((p) => p.text)
    .join("");
}

export default function Home() {
  const [input, setInput] = useState("");

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const text = input.trim();
      if (!text) return;

      setInput("");
    },
    [input],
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
            <Message key={1} from={"user"}>
              <MessageContent>
                TESTANDO..
                <MessageResponse>...</MessageResponse>
              </MessageContent>
            </Message>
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
              placeholder="Ex: benefícios do TypeScript para equipes..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <Button
              className="shrink-0 self-end"
              size="icon"
              variant={"default"}
              onClick={() => {}}
            >
              <CornerDownLeftIcon className="size-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
