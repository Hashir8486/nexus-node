"use client";

import { useSocket } from "@/components/providers/socket-provider";
import { Badge } from "@/components/ui/badge";

export function SocketIndicator() {
  const { isConnected } = useSocket();

  if (!isConnected) {
    return (
      <Badge variant="outline" className="border-yellow-600 bg-yellow-100 text-yellow-600">
        Polling
      </Badge>
    );
  }

  return (
    <Badge variant="outline" className="border-emerald-600 bg-emerald-100 text-emerald-600">
      Live
    </Badge>
  );
}
