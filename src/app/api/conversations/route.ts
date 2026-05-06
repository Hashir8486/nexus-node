import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: "User ID missing" }, { status: 400 });
    }

    let conversation = await db.conversation.findFirst({
      where: {
        OR: [
          { memberOneId: user.id, memberTwoId: userId },
          { memberOneId: userId, memberTwoId: user.id },
        ],
      },
      include: {
        memberOne: true,
        memberTwo: true,
      },
    });

    if (!conversation) {
      conversation = await db.conversation.create({
        data: {
          id: uuidv4(),
          memberOneId: user.id,
          memberTwoId: userId,
        },
        include: {
          memberOne: true,
          memberTwo: true,
        },
      });
    }

    return NextResponse.json(conversation);
  } catch (error) {
    console.error("[CONVERSATIONS_POST]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
