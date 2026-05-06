import { redirect } from "next/navigation";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";

export default async function ChannelPage({
  params,
}: {
  params: Promise<{ serverId: string; channelId: string }>;
}) {
  const user = await currentUser();

  if (!user) {
    return redirect("/login");
  }

  const { serverId, channelId } = await params;

  const channel = await db.channel.findUnique({
    where: { id: channelId },
  });

  const member = await db.member.findFirst({
    where: { serverId, userId: user.id },
  });

  if (!channel || !member) {
    return redirect("/");
  }

  return (
    <div className="flex h-full flex-col bg-white dark:bg-zinc-900">
      <ChatHeader serverId={serverId} name={channel.name} type="channel" />
      <ChatMessages
        name={channel.name}
        chatId={channel.id}
        apiUrl="/api/messages"
        socketQuery={{ channelId: channel.id, serverId }}
        paramKey="channelId"
        paramValue={channel.id}
        type="channel"
      />
      <ChatInput
        apiUrl="/api/messages"
        query={{ channelId: channel.id, serverId }}
        name={channel.name}
        type="channel"
      />
    </div>
  );
}
