import { redirect } from "next/navigation";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";
import { NavigationAction } from "./navigation-action";
import { NavigationItem } from "./navigation-item";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UserButton } from "./user-button";

export async function NavigationSidebar() {
  const user = await currentUser();

  if (!user) {
    return redirect("/login");
  }

  const servers = await db.server.findMany({
    where: {
      members: {
        some: {
          userId: user.id,
        },
      },
    },
  });

  return (
    <div className="flex h-full w-[72px] flex-col items-center space-y-4 bg-zinc-200 py-3 dark:bg-zinc-900">
      <NavigationAction />
      <Separator className="mx-auto h-[2px] w-10 rounded-md" />
      <ScrollArea className="w-full flex-1">
        {servers.map((server) => (
          <div key={server.id} className="mb-4">
            <NavigationItem
              id={server.id}
              name={server.name}
              imageUrl={server.imageUrl}
            />
          </div>
        ))}
      </ScrollArea>
      <div className="mt-auto flex flex-col items-center gap-y-4 pb-3">
        <UserButton />
      </div>
    </div>
  );
}
