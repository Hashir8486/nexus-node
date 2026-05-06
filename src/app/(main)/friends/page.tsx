"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { UserPlus, Check, X, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";

interface UserData {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
}

interface FriendRequestData {
  id: string;
  status: string;
  sender: UserData;
  receiver: UserData;
}

export default function FriendsPage() {
  const [email, setEmail] = useState("");
  const [friends, setFriends] = useState<FriendRequestData[]>([]);
  const [pending, setPending] = useState<FriendRequestData[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchFriends = async () => {
    try {
      const res = await axios.get("/api/friends");
      setFriends(res.data.friends);
      setPending(res.data.pending);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFriends();
  }, []);

  const sendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      await axios.post("/api/friends", { email });
      setSuccess("Friend request sent!");
      setEmail("");
      fetchFriends();
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error || "Failed to send request");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequest = async (id: string, action: "accept" | "reject") => {
    try {
      await axios.patch(`/api/friends/${id}`, { action });
      fetchFriends();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-full flex-col bg-white p-6 dark:bg-zinc-900">
      <h1 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
        <Users className="mr-2 inline h-6 w-6" />
        Friends
      </h1>

      <div className="mb-8 max-w-md">
        <h2 className="mb-3 text-lg font-semibold text-zinc-700 dark:text-zinc-300">
          Add Friend
        </h2>
        <form onSubmit={sendRequest} className="flex gap-2">
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading || !email}>
            <UserPlus className="mr-2 h-4 w-4" />
            Send
          </Button>
        </form>
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        {success && <p className="mt-2 text-sm text-emerald-500">{success}</p>}
      </div>

      {pending.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-3 text-lg font-semibold text-zinc-700 dark:text-zinc-300">
            Pending Requests ({pending.length})
          </h2>
          <div className="space-y-2">
            {pending.map((req) => (
              <div
                key={req.id}
                className="flex items-center gap-3 rounded-md bg-zinc-50 p-3 dark:bg-zinc-800"
              >
                <Avatar
                  src={req.sender.avatarUrl}
                  fallback={req.sender.name}
                  className="h-10 w-10"
                />
                <div className="flex-1">
                  <p className="font-medium text-zinc-900 dark:text-white">
                    {req.sender.name}
                  </p>
                  <p className="text-sm text-zinc-500">{req.sender.email}</p>
                </div>
                <Button
                  size="icon"
                  onClick={() => handleRequest(req.id, "accept")}
                  className="bg-emerald-500 hover:bg-emerald-600"
                >
                  <Check className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="destructive"
                  onClick={() => handleRequest(req.id, "reject")}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="mb-3 text-lg font-semibold text-zinc-700 dark:text-zinc-300">
          All Friends ({friends.length})
        </h2>
        {friends.length === 0 ? (
          <p className="text-sm text-zinc-500">
            No friends yet. Send a friend request to get started!
          </p>
        ) : (
          <div className="space-y-2">
            {friends.map((friend) => (
              <div
                key={friend.id}
                className="flex items-center gap-3 rounded-md bg-zinc-50 p-3 dark:bg-zinc-800"
              >
                <Avatar
                  src={friend.sender.avatarUrl || friend.receiver.avatarUrl}
                  fallback={friend.sender.name || friend.receiver.name}
                  className="h-10 w-10"
                />
                <div>
                  <p className="font-medium text-zinc-900 dark:text-white">
                    {friend.sender.name}
                  </p>
                  <p className="text-sm text-zinc-500">{friend.sender.email}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
