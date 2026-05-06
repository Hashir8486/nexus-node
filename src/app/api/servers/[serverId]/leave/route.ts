import { NextResponse } from "next/server";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ serverId: string }> }
) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { serverId } = await params;

    const server = await db.server.update({
      where: {
        id: serverId,
        userId: { not: user.id },
        members: { some: { userId: user.id } },
      },
      data: {
        members: {
          deleteMany: { userId: user.id },
        },
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.error("[SERVER_LEAVE]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
