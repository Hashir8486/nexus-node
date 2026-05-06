"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  ShieldAlert,
  ShieldCheck,
  MoreVertical,
  Shield,
  UserX,
} from "lucide-react";
import { useModal } from "@/hooks/use-modal-store";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar } from "@/components/ui/avatar";
import { MemberRole } from "@/generated/prisma/enums";

const roleIconMap = {
  GUEST: null,
  MODERATOR: <ShieldCheck className="ml-2 h-4 w-4 text-indigo-500" />,
  ADMIN: <ShieldAlert className="ml-2 h-4 w-4 text-rose-500" />,
};

export function ManageMembersModal() {
  const router = useRouter();
  const { onOpen, isOpen, onClose, type, data } = useModal();
  const [loadingId, setLoadingId] = useState("");

  const isModalOpen = isOpen && type === "manageMember";
  const { server } = data;

  const onKick = async (memberId: string) => {
    try {
      setLoadingId(memberId);
      const response = await axios.delete(
        `/api/members/${memberId}?serverId=${server?.id}`
      );
      router.refresh();
      onOpen("manageMember", { server: response.data });
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingId("");
    }
  };

  const onRoleChange = async (memberId: string, role: MemberRole) => {
    try {
      setLoadingId(memberId);
      const response = await axios.patch(
        `/api/members/${memberId}?serverId=${server?.id}`,
        { role }
      );
      router.refresh();
      onOpen("manageMember", { server: response.data });
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingId("");
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogClose onClick={onClose} />
        <DialogHeader>
          <DialogTitle>Manage Members</DialogTitle>
          <DialogDescription>
            {server?.members?.length} Member{(server?.members?.length || 0) !== 1 ? "s" : ""}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="mt-4 max-h-[420px] pr-2">
          {server?.members?.map((member) => (
            <div key={member.id} className="mb-4 flex items-center gap-x-2">
              <Avatar
                src={member.user.avatarUrl}
                fallback={member.user.name}
                className="h-8 w-8"
              />
              <div className="flex flex-col gap-y-1">
                <div className="flex items-center text-sm font-semibold">
                  {member.user.name}
                  {roleIconMap[member.role]}
                </div>
                <p className="text-xs text-zinc-500">{member.user.email}</p>
              </div>
              {server.userId !== member.userId && loadingId !== member.id && (
                <div className="ml-auto flex items-center gap-x-2">
                  <button
                    onClick={() =>
                      onRoleChange(
                        member.id,
                        member.role === "MODERATOR" ? "GUEST" : "MODERATOR"
                      )
                    }
                    className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    title={member.role === "MODERATOR" ? "Remove moderator" : "Make moderator"}
                  >
                    <Shield className="h-4 w-4 text-zinc-500" />
                  </button>
                  <button
                    onClick={() => onKick(member.id)}
                    className="rounded p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    title="Kick member"
                  >
                    <UserX className="h-4 w-4 text-red-500" />
                  </button>
                </div>
              )}
              {loadingId === member.id && (
                <div className="ml-auto animate-spin">
                  <MoreVertical className="h-4 w-4 text-zinc-500" />
                </div>
              )}
            </div>
          ))}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
