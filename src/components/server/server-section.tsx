"use client";

import { Plus } from "lucide-react";
import { ChannelType, MemberRole } from "@/generated/prisma/enums";
import type { Server, Member, User, Channel } from "@/generated/prisma/browser";
import { useModal } from "@/hooks/use-modal-store";
import { Tooltip } from "@/components/ui/tooltip";

type ServerWithMembersAndChannels = Server & {
  members: (Member & { user: User })[];
  channels: Channel[];
};

interface ServerSectionProps {
  label: string;
  role?: MemberRole;
  sectionType: "channels" | "members";
  channelType?: ChannelType;
  server?: ServerWithMembersAndChannels;
}

export function ServerSection({
  label,
  role,
  sectionType,
  channelType,
  server,
}: ServerSectionProps) {
  const { onOpen } = useModal();

  return (
    <div className="flex items-center justify-between py-2">
      <p className="text-xs font-semibold uppercase text-zinc-500 dark:text-zinc-400">
        {label}
      </p>
      {role !== MemberRole.GUEST && sectionType === "channels" && (
        <Tooltip content="Create Channel" side="top">
          <button
            onClick={() =>
              onOpen("createChannel", { server, channelType })
            }
            className="text-zinc-500 transition hover:text-zinc-600 dark:text-zinc-400 dark:hover:text-zinc-300"
          >
            <Plus className="h-4 w-4" />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
