"use client";

import { useState } from "react";
import { Plus, SendHorizonal } from "lucide-react";
import { useSocket } from "@/components/providers/socket-provider";

interface ChatInputProps {
  apiUrl: string;
  query: Record<string, string>;
  name: string;
  type: "channel" | "conversation";
}

export function ChatInput({ apiUrl, query, name, type }: ChatInputProps) {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { socket } = useSocket();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) return;

    try {
      setIsLoading(true);

      const url = new URL(apiUrl, window.location.origin);
      Object.entries(query).forEach(([key, value]) => {
        url.searchParams.set(key, value);
      });

      const res = await fetch(url.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (res.ok && socket) {
        const message = await res.json();
        socket.emit("message", message);
      }

      setContent("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="px-4 pb-6">
      <div className="relative">
        <button
          type="button"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-zinc-400 p-1 transition hover:bg-zinc-500 dark:bg-zinc-500 dark:hover:bg-zinc-400"
        >
          <Plus className="h-4 w-4 text-white" />
        </button>
        <input
          disabled={isLoading}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={`Message ${type === "conversation" ? name : "#" + name}`}
          className="w-full rounded-lg bg-zinc-200/90 px-14 py-3 text-zinc-900 focus:outline-none dark:bg-zinc-700/75 dark:text-zinc-200"
        />
        <button
          type="submit"
          disabled={isLoading || !content.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 transition hover:text-zinc-600 disabled:opacity-50 dark:text-zinc-400 dark:hover:text-zinc-300"
        >
          <SendHorizonal className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}
