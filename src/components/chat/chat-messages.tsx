"use client";

import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { useSocket } from "@/components/providers/socket-provider";
import { ChatItem } from "./chat-item";

interface MessageWithMemberAndUser {
  id: string;
  content: string;
  fileUrl: string | null;
  deleted: boolean;
  createdAt: string;
  updatedAt: string;
  memberId: string;
  channelId: string;
  member: {
    id: string;
    role: string;
    user: {
      id: string;
      name: string;
      email: string;
      avatarUrl: string | null;
    };
  };
}

interface ChatMessagesProps {
  name: string;
  chatId: string;
  apiUrl: string;
  socketQuery: Record<string, string>;
  paramKey: "channelId" | "conversationId";
  paramValue: string;
  type: "channel" | "conversation";
}

const DATE_FORMAT = "d MMM yyyy, HH:mm";

export function ChatMessages({
  name,
  chatId,
  apiUrl,
  socketQuery,
  paramKey,
  paramValue,
  type,
}: ChatMessagesProps) {
  const [messages, setMessages] = useState<MessageWithMemberAndUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { socket } = useSocket();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const url = new URL(apiUrl, window.location.origin);
        url.searchParams.set(paramKey, paramValue);
        const res = await fetch(url.toString());
        if (res.ok) {
          const data = await res.json();
          setMessages(data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMessages();
  }, [apiUrl, paramKey, paramValue]);

  useEffect(() => {
    if (!socket) return;

    const messageHandler = (message: MessageWithMemberAndUser) => {
      setMessages((prev) => [...prev, message]);
    };

    socket.on(`chat:${chatId}:messages`, messageHandler);

    return () => {
      socket.off(`chat:${chatId}:messages`, messageHandler);
    };
  }, [socket, chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-sm text-zinc-500">Loading messages...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto py-4">
      {messages.length === 0 && (
        <div className="flex flex-1 flex-col items-center justify-center">
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">
            {type === "channel" ? `Welcome to #${name}!` : `Start a conversation with ${name}`}
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            {type === "channel"
              ? `This is the start of the #${name} channel.`
              : `This is the beginning of your direct messages.`}
          </p>
        </div>
      )}
      <div className="mt-auto flex flex-col gap-y-2 px-4">
        {messages.map((message) => (
          <ChatItem
            key={message.id}
            id={message.id}
            content={message.content}
            member={message.member}
            timestamp={format(new Date(message.createdAt), DATE_FORMAT)}
            fileUrl={message.fileUrl}
            deleted={message.deleted}
            isUpdated={message.updatedAt !== message.createdAt}
          />
        ))}
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
