"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useModal } from "@/hooks/use-modal-store";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CreateChannelModal() {
  const { isOpen, onClose, type, data } = useModal();
  const router = useRouter();
  const [name, setName] = useState("");
  const [channelType, setChannelType] = useState<"TEXT" | "VOICE" | "VIDEO">(
    data.channelType || "TEXT"
  );
  const [isLoading, setIsLoading] = useState(false);

  const isModalOpen = isOpen && type === "createChannel";

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await axios.post(`/api/channels?serverId=${data.server?.id}`, {
        name,
        type: channelType,
      });
      setName("");
      router.refresh();
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogClose onClick={onClose} />
        <DialogHeader>
          <DialogTitle>Create Channel</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit}>
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Channel Type
              </label>
              <div className="flex gap-2">
                {(["TEXT", "VOICE", "VIDEO"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setChannelType(t)}
                    className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      channelType === t
                        ? "bg-indigo-500 text-white"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Channel Name
              </label>
              <Input
                disabled={isLoading}
                value={name}
                onChange={(e) => setName(e.target.value.toLowerCase().replace(/\s/g, "-"))}
                placeholder="new-channel"
              />
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button disabled={isLoading || !name} type="submit">
              Create
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
