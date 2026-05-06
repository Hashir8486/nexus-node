import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const friends = await db.friendRequest.findMany({
      where: {
        OR: [
          { senderId: user.id, status: "ACCEPTED" },
          { receiverId: user.id, status: "ACCEPTED" },
        ],
      },
      include: {
        sender: true,
        receiver: true,
      },
    });

    const pending = await db.friendRequest.findMany({
      where: {
        receiverId: user.id,
        status: "PENDING",
      },
      include: {
        sender: true,
      },
    });

    return NextResponse.json({ friends, pending });
  } catch (error) {
    console.error("[FRIENDS_GET]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    if (email === user.email) {
      return NextResponse.json({ error: "Cannot send friend request to yourself" }, { status: 400 });
    }

    const receiver = await db.user.findUnique({
      where: { email },
    });

    if (!receiver) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const existingRequest = await db.friendRequest.findFirst({
      where: {
        OR: [
          { senderId: user.id, receiverId: receiver.id },
          { senderId: receiver.id, receiverId: user.id },
        ],
      },
    });

    if (existingRequest) {
      return NextResponse.json({ error: "Friend request already exists" }, { status: 400 });
    }

    const friendRequest = await db.friendRequest.create({
      data: {
        id: uuidv4(),
        senderId: user.id,
        receiverId: receiver.id,
      },
      include: {
        sender: true,
        receiver: true,
      },
    });

    return NextResponse.json(friendRequest);
  } catch (error) {
    console.error("[FRIENDS_POST]", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
