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

    const { name, imageUrl } = await req.json();

    if (!name) {
      return NextResponse.json({ error: "Server name is required" }, { status: 400 });
    }

    const server = await db.server.create({
      data: {
        id: uuidv4(),
        name,
        imageUrl,
        inviteCode: uuidv4(),
        userId: user.id,
        channels: {
          create: [
            {
              id: uuidv4(),
              name: "general",
              userId: user.id,
            },
          ],
        },
        members: {
          create: [
            {
              id: uuidv4(),
              userId: user.id,
              role: MemberRole.ADMIN,
            },
          ],
        },
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.error("[SERVERS_POST]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
