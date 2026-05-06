"use client";

import { ShieldAlert, ShieldCheck } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";

const roleIconMap: Record<string, React.ReactNode> = {
  GUEST: null,
  MODERATOR: <ShieldCheck className="ml-2 h-4 w-4 text-indigo-500" />,
  ADMIN: <ShieldAlert className="ml-2 h-4 w-4 text-rose-500" />,
};

interface ChatItemProps {
  id: string;
  content: string;
  member: {
    id: string;
    role: string;
    user: {
      id: string;
      name: string;
      avatarUrl: string | null;
    };
  };
  timestamp: string;
  fileUrl: string | null;
  deleted: boolean;
  isUpdated: boolean;
}

export function ChatItem({
  content,
  member,
  timestamp,
  fileUrl,
  deleted,
  isUpdated,
}: ChatItemProps) {
  return (
    <div className="group relative flex items-start gap-x-3 px-4 py-2 transition hover:bg-zinc-100/50 dark:hover:bg-zinc-800/50">
      <Avatar
        src={member.user.avatarUrl}
        fallback={member.user.name}
        className="mt-0.5 h-8 w-8"
      />
      <div className="flex w-full flex-col">
        <div className="flex items-center gap-x-2">
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">
            {member.user.name}
          </p>
          {roleIconMap[member.role]}
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {timestamp}
          </span>
        </div>
        {fileUrl && (
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 text-sm text-indigo-500 hover:underline"
          >
            Attachment
          </a>
        )}
        {!deleted ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            {content}
            {isUpdated && (
              <span className="mx-2 text-[10px] text-zinc-500">(edited)</span>
            )}
          </p>
        ) : (
          <p className="mt-1 text-xs italic text-zinc-500">
            This message has been deleted.
          </p>
        )}
      </div>
    </div>
  );
}
