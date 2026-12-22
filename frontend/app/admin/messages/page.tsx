"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";

type Message = {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

export default function AdminMessagesPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const loadMessages = useCallback(async () => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    try {
      const res = await fetch(`${API_URL}/admin/messages`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Unauthorized");
      setMessages(await res.json());
    } catch {
      localStorage.removeItem("admin_token");
      router.push("/admin/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadMessages();
  }, [loadMessages]);

  async function markAsRead(id: number) {
    const token = localStorage.getItem("admin_token");
    await fetch(`${API_URL}/admin/messages/${id}/read`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });
    await loadMessages();
  }

  if (loading) {
    return <p className="text-gray-700">Loading messages...</p>;
  }

  return (
    <section className="space-y-6">
      <div>
        <Link href="/admin" className="text-sm font-medium text-green-800">
          ← Back to dashboard
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-green-800">
          Contact Messages
        </h1>
      </div>

      {messages.length === 0 ? (
        <p className="text-gray-700">No message received yet.</p>
      ) : (
        <ul className="space-y-3">
          {messages.map((message) => (
            <li
              key={message.id}
              className={`rounded-lg border p-4 ${
                message.is_read ? "" : "border-green-700 bg-green-50"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">
                    {message.name}
                    {!message.is_read && (
                      <span className="ml-2 rounded bg-green-800 px-2 py-0.5 text-xs font-semibold text-white">
                        New
                      </span>
                    )}
                  </h2>
                  <p className="mt-1 text-sm text-gray-700">
                    Phone: {message.phone}
                    {message.email && <> · Email: {message.email}</>}
                  </p>
                  <p className="mt-2 text-sm text-gray-800">
                    {message.message}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    Received on{" "}
                    {new Date(message.created_at).toLocaleDateString("en-GB")}
                  </p>
                </div>
                {!message.is_read && (
                  <button
                    onClick={() => markAsRead(message.id)}
                    className="rounded border border-green-800 px-3 py-1 text-sm font-semibold text-green-800"
                  >
                    Mark as read
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}