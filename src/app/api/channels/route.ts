import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";
import { MemberRole } from "@/generated/prisma/client";

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const serverId = searchParams.get("serverId");
    const { name, type } = await req.json();

    if (!serverId) {
      return NextResponse.json({ error: "Server ID missing" }, { status: 400 });
    }

    if (!name) {
      return NextResponse.json({ error: "Channel name is required" }, { status: 400 });
    }

    if (name === "general") {
      return NextResponse.json({ error: "Channel name cannot be 'general'" }, { status: 400 });
    }

    const server = await db.server.update({
      where: {
        id: serverId,
        members: {
          some: {
            userId: user.id,
            role: { in: [MemberRole.ADMIN, MemberRole.MODERATOR] },
          },
        },
      },
      data: {
        channels: {
          create: {
            id: uuidv4(),
            name,
            type,
            userId: user.id,
          },
        },
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.error("[CHANNELS_POST]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
