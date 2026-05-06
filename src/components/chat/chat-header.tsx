import { Hash } from "lucide-react";
import { SocketIndicator } from "./socket-indicator";

interface ChatHeaderProps {
  serverId: string;
  name: string;
  type: "channel" | "conversation";
  imageUrl?: string;
}

export function ChatHeader({ name, type }: ChatHeaderProps) {
  return (
    <div className="flex h-12 items-center border-b-2 border-zinc-200 px-3 font-semibold dark:border-zinc-700">
      {type === "channel" && (
        <Hash className="mr-2 h-5 w-5 text-zinc-500 dark:text-zinc-400" />
      )}
      <p className="text-md font-semibold text-zinc-900 dark:text-white">{name}</p>
      <div className="ml-auto flex items-center">
        <SocketIndicator />
      </div>
    </div>
  );
}
