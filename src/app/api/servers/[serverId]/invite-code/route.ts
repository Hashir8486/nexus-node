import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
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
      where: { id: serverId, userId: user.id },
      data: { inviteCode: uuidv4() },
      include: {
        members: { include: { user: true } },
        channels: true,
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.error("[SERVER_INVITE_CODE]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
