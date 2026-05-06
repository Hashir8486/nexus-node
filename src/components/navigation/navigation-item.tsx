"use client";

import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/components/ui/tooltip";
import Image from "next/image";

interface NavigationItemProps {
  id: string;
  name: string;
  imageUrl: string | null;
}

export function NavigationItem({ id, name, imageUrl }: NavigationItemProps) {
  const params = useParams();
  const router = useRouter();

  const onClick = () => {
    router.push(`/servers/${id}`);
  };

  return (
    <Tooltip content={name} side="right">
      <button onClick={onClick} className="group relative flex items-center">
        <div
          className={cn(
            "absolute left-0 w-[4px] rounded-r-full bg-zinc-900 transition-all dark:bg-white",
            params?.serverId !== id && "group-hover:h-[20px]",
            params?.serverId === id ? "h-[36px]" : "h-[8px]"
          )}
        />
        <div
          className={cn(
            "group relative mx-3 flex h-[48px] w-[48px] overflow-hidden rounded-[24px] transition-all group-hover:rounded-[16px]",
            params?.serverId === id && "rounded-[16px] bg-indigo-500 text-white"
          )}
        >
          {imageUrl ? (
            <Image fill src={imageUrl} alt={name} className="object-cover" />
          ) : (
            <div
              className={cn(
                "flex h-full w-full items-center justify-center bg-zinc-300 text-sm font-semibold dark:bg-zinc-700",
                params?.serverId === id && "bg-indigo-500 text-white dark:bg-indigo-500"
              )}
            >
              {name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>
      </button>
    </Tooltip>
  );
}
