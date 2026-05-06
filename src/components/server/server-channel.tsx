"use client";

import { useParams, useRouter } from "next/navigation";
import { Hash, Mic, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChannelType, MemberRole } from "@/generated/prisma/enums";
import type { Channel, Server } from "@/generated/prisma/browser";

const iconMap = {
  [ChannelType.TEXT]: Hash,
  [ChannelType.VOICE]: Mic,
  [ChannelType.VIDEO]: Video,
};

interface ServerChannelProps {
  channel: Channel;
  server: Server;
  role?: MemberRole;
}

export function ServerChannel({ channel, server, role }: ServerChannelProps) {
  const params = useParams();
  const router = useRouter();
  const Icon = iconMap[channel.type];

  const onClick = () => {
    router.push(`/servers/${server.id}/channels/${channel.id}`);
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "group mb-1 flex w-full items-center gap-x-2 rounded-md px-2 py-2 transition hover:bg-zinc-200/50 dark:hover:bg-zinc-700/50",
        params?.channelId === channel.id && "bg-zinc-200/80 dark:bg-zinc-700"
      )}
    >
      <Icon className="h-5 w-5 shrink-0 text-zinc-500 dark:text-zinc-400" />
      <p
        className={cn(
          "truncate text-sm font-semibold text-zinc-500 transition group-hover:text-zinc-600 dark:text-zinc-400 dark:group-hover:text-zinc-300",
          params?.channelId === channel.id &&
            "text-zinc-900 dark:text-zinc-200"
        )}
      >
        {channel.name}
      </p>
    </button>
  );
}
