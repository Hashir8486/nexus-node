import { create } from "zustand";
import type { Server, Channel, Member, User } from "@/generated/prisma/browser";

export type ModalType =
  | "createServer"
  | "invite"
  | "editServer"
  | "createChannel"
  | "editChannel"
  | "deleteChannel"
  | "deleteServer"
  | "leaveServer"
  | "manageMember";

type ServerWithMembersAndUsers = Server & {
  members: (Member & { user: User })[];
  channels: Channel[];
};

interface ModalData {
  server?: ServerWithMembersAndUsers;
  channel?: Channel;
  channelType?: "TEXT" | "VOICE" | "VIDEO";
}

interface ModalStore {
  type: ModalType | null;
  data: ModalData;
  isOpen: boolean;
  onOpen: (type: ModalType, data?: ModalData) => void;
  onClose: () => void;
}

export const useModal = create<ModalStore>((set) => ({
  type: null,
  data: {},
  isOpen: false,
  onOpen: (type, data = {}) => set({ isOpen: true, type, data }),
  onClose: () => set({ type: null, isOpen: false }),
}));
