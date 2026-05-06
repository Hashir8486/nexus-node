"use client";

import { useParams, useRouter } from "next/navigation";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { MemberRole } from "@/generated/prisma/enums";
import type { Member, User } from "@/generated/prisma/browser";
import { Avatar } from "@/components/ui/avatar";

const roleIconMap = {
  [MemberRole.GUEST]: null,
  [MemberRole.MODERATOR]: <ShieldCheck className="ml-2 h-4 w-4 text-indigo-500" />,
  [MemberRole.ADMIN]: <ShieldAlert className="ml-2 h-4 w-4 text-rose-500" />,
};

interface ServerMemberProps {
  member: Member & { user: User };
}

export function ServerMember({ member }: ServerMemberProps) {
  const params = useParams();
  const router = useRouter();

  const onClick = () => {
    router.push(`/conversations/${member.userId}`);
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "group mb-1 flex w-full items-center gap-x-2 rounded-md px-2 py-2 transition hover:bg-zinc-200/50 dark:hover:bg-zinc-700/50"
      )}
    >
      <Avatar
        src={member.user.avatarUrl}
        fallback={member.user.name}
        className="h-8 w-8"
      />
      <p className="truncate text-sm font-semibold text-zinc-500 transition group-hover:text-zinc-600 dark:text-zinc-400 dark:group-hover:text-zinc-300">
        {member.user.name}
      </p>
      {roleIconMap[member.role]}
    </button>
  );
}
