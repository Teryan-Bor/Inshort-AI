"use client";
import { ChatInput } from "@/app/components/ChatInput";
import { useEffect, useRef, useState } from "react";
import { Message } from "./types";
import UserMessage from "./components/UserMessage";
import AssistantMessage from "./components/AssistantMessage";
import type { assistantStatus } from "./types";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<assistantStatus>("idle");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({behavior: "smooth"});
  }, [messages])

  const fetchReq = async (text: string) => {
    console.log("Fetch request function");
    
    setStatus("loading");

    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", text: text, tasks: null },
    ]);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error(`Ошибка сервера: ${response.status}`);
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          status: status,
          text: data.summary,
          tasks: data.tasks ?? [],
        },
      ]);

      setStatus("success");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Не удалось отправить текст";
      setStatus("error");

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          status: "error",
          text: message,
          tasks: null
        },
      ]);

      console.error(message, error);
      throw error;
    }
  };

  return (
    <div className="relative w-full h-screen flex flex-col">
      <div className="flex flex-col flex-1 gap-5 py-4 px-8 overflow-y-auto min-h-0 bg-gray-900 messages-wrapper">
        {messages.map((item) =>
          item.role === "user" ? (
            <UserMessage key={item.id} text={item.text} />
          ) : (
            <AssistantMessage key={item.id} {...item} />
          ),
        )}
        <div ref={bottomRef}></div>
      </div>
      <div className="flex flex-row shrink-0 py-4 px-2 min-h-[100px] w-full">
        <ChatInput onFetch={fetchReq} />
      </div>
    </div>
  );
}
