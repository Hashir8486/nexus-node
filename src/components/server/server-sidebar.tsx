import { redirect } from "next/navigation";
import { Hash, Mic, Video, ShieldAlert, ShieldCheck } from "lucide-react";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";
import { ChannelType, MemberRole } from "@/generated/prisma/client";
import { ServerHeader } from "./server-header";
import { ServerSection } from "./server-section";
import { ServerChannel } from "./server-channel";
import { ServerMember } from "./server-member";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ServerSidebarProps {
  serverId: string;
}

const iconMap = {
  [ChannelType.TEXT]: Hash,
  [ChannelType.VOICE]: Mic,
  [ChannelType.VIDEO]: Video,
};

const roleIconMap = {
  [MemberRole.GUEST]: null,
  [MemberRole.MODERATOR]: <ShieldCheck className="mr-2 h-4 w-4 text-indigo-500" />,
  [MemberRole.ADMIN]: <ShieldAlert className="mr-2 h-4 w-4 text-rose-500" />,
};

export async function ServerSidebar({ serverId }: ServerSidebarProps) {
  const user = await currentUser();

  if (!user) {
    return redirect("/login");
  }

  const server = await db.server.findUnique({
    where: { id: serverId },
    include: {
      channels: { orderBy: { createdAt: "asc" } },
      members: {
        include: { user: true },
        orderBy: { role: "asc" },
      },
    },
  });

  if (!server) {
    return redirect("/");
  }

  const textChannels = server.channels.filter((c) => c.type === ChannelType.TEXT);
  const voiceChannels = server.channels.filter((c) => c.type === ChannelType.VOICE);
  const videoChannels = server.channels.filter((c) => c.type === ChannelType.VIDEO);
  const members = server.members.filter((m) => m.userId !== user.id);
  const role = server.members.find((m) => m.userId === user.id)?.role;

  return (
    <div className="flex h-full w-60 flex-col bg-zinc-100 dark:bg-zinc-800">
      <ServerHeader server={server} role={role} />
      <ScrollArea className="flex-1 px-3">
        <Separator className="my-2" />
        {!!textChannels?.length && (
          <div className="mb-2">
            <ServerSection
              sectionType="channels"
              channelType={ChannelType.TEXT}
              role={role}
              label="Text Channels"
              server={server}
            />
            {textChannels.map((channel) => (
              <ServerChannel
                key={channel.id}
                channel={channel}
                role={role}
                server={server}
              />
            ))}
          </div>
        )}
        {!!voiceChannels?.length && (
          <div className="mb-2">
            <ServerSection
              sectionType="channels"
              channelType={ChannelType.VOICE}
              role={role}
              label="Voice Channels"
              server={server}
            />
            {voiceChannels.map((channel) => (
              <ServerChannel
                key={channel.id}
                channel={channel}
                role={role}
                server={server}
              />
            ))}
          </div>
        )}
        {!!videoChannels?.length && (
          <div className="mb-2">
            <ServerSection
              sectionType="channels"
              channelType={ChannelType.VIDEO}
              role={role}
              label="Video Channels"
              server={server}
            />
            {videoChannels.map((channel) => (
              <ServerChannel
                key={channel.id}
                channel={channel}
                role={role}
                server={server}
              />
            ))}
          </div>
        )}
        {!!members?.length && (
          <div className="mb-2">
            <ServerSection
              sectionType="members"
              role={role}
              label="Members"
              server={server}
            />
            {members.map((member) => (
              <ServerMember key={member.id} member={member} />
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
