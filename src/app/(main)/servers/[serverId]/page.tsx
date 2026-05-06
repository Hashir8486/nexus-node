import { redirect } from "next/navigation";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function ServerPage({
  params,
}: {
  params: Promise<{ serverId: string }>;
}) {
  const user = await currentUser();

  if (!user) {
    return redirect("/login");
  }

  const { serverId } = await params;

  const server = await db.server.findUnique({
    where: {
      id: serverId,
      members: {
        some: { userId: user.id },
      },
    },
    include: {
      channels: {
        where: { name: "general" },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  const initialChannel = server?.channels[0];

  if (initialChannel) {
    return redirect(`/servers/${serverId}/channels/${initialChannel.id}`);
  }

  return null;
}
