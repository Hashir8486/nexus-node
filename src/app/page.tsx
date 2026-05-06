import { redirect } from "next/navigation";
import { currentUser } from "@/lib/current-user";
import { db } from "@/lib/db";

export default async function Home() {
  const user = await currentUser();

  if (!user) {
    return redirect("/login");
  }

  const server = await db.server.findFirst({
    where: {
      members: {
        some: { userId: user.id },
      },
    },
  });

  if (server) {
    return redirect(`/servers/${server.id}`);
  }

  return (
    <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-indigo-900 via-zinc-900 to-zinc-900 text-white">
      <div className="text-center">
        <h1 className="mb-4 text-5xl font-bold">
          Welcome to <span className="text-indigo-400">NexusNode</span>
        </h1>
        <p className="mb-8 text-lg text-zinc-400">
          Connect with people worldwide through shared interests
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="/friends"
            className="rounded-lg bg-zinc-700 px-6 py-3 font-medium transition hover:bg-zinc-600"
          >
            Find Friends
          </a>
        </div>
        <p className="mt-6 text-sm text-zinc-500">
          Create a server using the + button in the sidebar to get started!
        </p>
      </div>
    </div>
  );
}
