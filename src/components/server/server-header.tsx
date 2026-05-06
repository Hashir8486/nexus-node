"use client";

import { useState } from "react";
import {
  ChevronDown,
  LogOut,
  PlusCircle,
  Settings,
  Trash,
  UserPlus,
  Users,
} from "lucide-react";
import { MemberRole } from "@/generated/prisma/enums";
import type { Server, Member, User, Channel } from "@/generated/prisma/browser";
import { useModal } from "@/hooks/use-modal-store";

type ServerWithMembersAndChannels = Server & {
  members: (Member & { user: User })[];
  channels: Channel[];
};

interface ServerHeaderProps {
  server: ServerWithMembersAndChannels;
  role?: MemberRole;
}

export function ServerHeader({ server, role }: ServerHeaderProps) {
  const { onOpen } = useModal();
  const [open, setOpen] = useState(false);

  const isAdmin = role === MemberRole.ADMIN;
  const isModerator = isAdmin || role === MemberRole.MODERATOR;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex h-12 w-full items-center border-b-2 border-zinc-200 px-3 font-semibold transition hover:bg-zinc-200/50 dark:border-zinc-700 dark:hover:bg-zinc-700/50"
      >
        {server.name}
        <ChevronDown className="ml-auto h-5 w-5" />
      </button>
      {open && (
        <div className="absolute left-2 right-2 top-full z-10 mt-1 rounded-md bg-white p-1 shadow-lg dark:bg-zinc-900">
          {isModerator && (
            <button
              onClick={() => {
                onOpen("invite", { server });
                setOpen(false);
              }}
              className="flex w-full items-center rounded px-2 py-1.5 text-sm text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-zinc-800"
            >
              Invite People
              <UserPlus className="ml-auto h-4 w-4" />
            </button>
          )}
          {isAdmin && (
            <button
              onClick={() => {
                onOpen("manageMember", { server });
                setOpen(false);
              }}
              className="flex w-full items-center rounded px-2 py-1.5 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800"
            >
              Manage Members
              <Users className="ml-auto h-4 w-4" />
            </button>
          )}
          {isModerator && (
            <button
              onClick={() => {
                onOpen("createChannel", { server });
                setOpen(false);
              }}
              className="flex w-full items-center rounded px-2 py-1.5 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-800"
            >
              Create Channel
              <PlusCircle className="ml-auto h-4 w-4" />
            </button>
          )}
          {isAdmin && (
            <button
              onClick={() => {
                onOpen("deleteServer", { server });
                setOpen(false);
              }}
              className="flex w-full items-center rounded px-2 py-1.5 text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-zinc-800"
            >
              Delete Server
              <Trash className="ml-auto h-4 w-4" />
            </button>
          )}
          {!isAdmin && (
            <button
              onClick={() => {
                onOpen("leaveServer", { server });
                setOpen(false);
              }}
              className="flex w-full items-center rounded px-2 py-1.5 text-sm text-rose-500 hover:bg-rose-50 dark:hover:bg-zinc-800"
            >
              Leave Server
              <LogOut className="ml-auto h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
