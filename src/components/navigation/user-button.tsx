"use client";

import { signOut, useSession } from "next-auth/react";
import { LogOut, User } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { Avatar } from "@/components/ui/avatar";

export function UserButton() {
  const { data: session } = useSession();

  return (
    <div className="flex flex-col items-center gap-y-2">
      <Tooltip content={session?.user?.name || "User"} side="right">
        <Avatar
          src={session?.user?.image}
          fallback={session?.user?.name || "U"}
          className="h-[48px] w-[48px] cursor-pointer"
        />
      </Tooltip>
      <Tooltip content="Logout" side="right">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex h-[48px] w-[48px] items-center justify-center rounded-[24px] bg-zinc-300 transition-all hover:rounded-[16px] hover:bg-red-500 dark:bg-zinc-700"
        >
          <LogOut className="h-5 w-5 text-zinc-500 hover:text-white" />
        </button>
      </Tooltip>
    </div>
  );
}
