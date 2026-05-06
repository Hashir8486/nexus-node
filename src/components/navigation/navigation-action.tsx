"use client";

import { Plus } from "lucide-react";
import { useModal } from "@/hooks/use-modal-store";
import { Tooltip } from "@/components/ui/tooltip";

export function NavigationAction() {
  const { onOpen } = useModal();

  return (
    <div>
      <Tooltip content="Add a server" side="right">
        <button
          onClick={() => onOpen("createServer")}
          className="group flex items-center"
        >
          <div className="mx-3 flex h-[48px] w-[48px] items-center justify-center overflow-hidden rounded-[24px] bg-zinc-300 transition-all group-hover:rounded-[16px] group-hover:bg-emerald-500 dark:bg-zinc-700">
            <Plus className="text-emerald-500 transition group-hover:text-white" size={25} />
          </div>
        </button>
      </Tooltip>
    </div>
  );
}
