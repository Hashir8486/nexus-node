import { NextResponse } from "next/server";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { memberId } = await params;
    const { searchParams } = new URL(req.url);
    const serverId = searchParams.get("serverId");
    const { role } = await req.json();

    if (!serverId) {
      return NextResponse.json({ error: "Server ID missing" }, { status: 400 });
    }

    const server = await db.server.update({
      where: { id: serverId, userId: user.id },
      data: {
        members: {
          update: {
            where: { id: memberId, userId: { not: user.id } },
            data: { role },
          },
        },
      },
      include: {
        members: {
          include: { user: true },
          orderBy: { role: "asc" },
        },
        channels: true,
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.error("[MEMBER_PATCH]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ memberId: string }> }
) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { memberId } = await params;
    const { searchParams } = new URL(req.url);
    const serverId = searchParams.get("serverId");

    if (!serverId) {
      return NextResponse.json({ error: "Server ID missing" }, { status: 400 });
    }

    const server = await db.server.update({
      where: { id: serverId, userId: user.id },
      data: {
        members: {
          deleteMany: { id: memberId, userId: { not: user.id } },
        },
      },
      include: {
        members: {
          include: { user: true },
          orderBy: { role: "asc" },
        },
        channels: true,
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.error("[MEMBER_DELETE]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
