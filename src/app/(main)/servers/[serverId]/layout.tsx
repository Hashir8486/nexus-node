import { redirect } from "next/navigation";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";
import { ServerSidebar } from "@/components/server/server-sidebar";

export default async function ServerLayout({
  children,
  params,
}: {
  children: React.ReactNode;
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
  });

  if (!server) {
    return redirect("/");
  }

  return (
    <div className="flex h-full">
      <div className="hidden h-full md:flex">
        <ServerSidebar serverId={serverId} />
      </div>
      <main className="h-full flex-1">{children}</main>
    </div>
  );
}
