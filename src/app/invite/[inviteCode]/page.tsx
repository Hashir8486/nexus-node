import { redirect } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function InvitePage({
  params,
}: {
  params: Promise<{ inviteCode: string }>;
}) {
  const user = await currentUser();

  if (!user) {
    return redirect("/login");
  }

  const { inviteCode } = await params;

  if (!inviteCode) {
    return redirect("/");
  }

  const existingServer = await db.server.findFirst({
    where: {
      inviteCode,
      members: {
        some: { userId: user.id },
      },
    },
  });

  if (existingServer) {
    return redirect(`/servers/${existingServer.id}`);
  }

  const server = await db.server.update({
    where: { inviteCode },
    data: {
      members: {
        create: [
          {
            id: uuidv4(),
            userId: user.id,
          },
        ],
      },
    },
  });

  if (server) {
    return redirect(`/servers/${server.id}`);
  }

  return null;
}
