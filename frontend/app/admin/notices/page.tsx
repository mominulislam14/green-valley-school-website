"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";

type Notice = {
  id: number;
  title: string;
  body: string;
  is_published: boolean;
  created_at: string;
};

export default function AdminNoticesPage() {
  const router = useRouter();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", body: "", is_published: true });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const loadNotices = useCallback(async () => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    try {
      const res = await fetch(`${API_URL}/admin/notices`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Unauthorized");
      setNotices(await res.json());
    } catch {
      localStorage.removeItem("admin_token");
      router.push("/admin/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadNotices();
  }, [loadNotices]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const token = localStorage.getItem("admin_token");
    const url =
      editingId === null
        ? `${API_URL}/admin/notices`
        : `${API_URL}/admin/notices/${editingId}`;
    const method = editingId === null ? "POST" : "PUT";
    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setForm({ title: "", body: "", is_published: true });
      setEditingId(null);
      await loadNotices();
    } catch {
      setError("Could not save the notice. Please try again.");
    }
  }

  function startEdit(notice: Notice) {
    setEditingId(notice.id);
    setForm({
      title: notice.title,
      body: notice.body,
      is_published: notice.is_published,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Delete this notice?")) return;
    const token = localStorage.getItem("admin_token");
    await fetch(`${API_URL}/admin/notices/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    await loadNotices();
  }

  if (loading) return <p className="text-gray-700">Loading notices...</p>;

  return (
    <section className="space-y-8">
      <div>
        <Link href="/admin" className="text-sm font-medium text-green-800">
          ← Back to dashboard
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-green-800">
          Manage Notices
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl space-y-4 rounded-lg border p-5"
      >
        <h2 className="text-xl font-semibold">
          {editingId === null ? "Create Notice" : "Edit Notice"}
        </h2>
        <div>
          <label className="mb-1 block text-sm font-medium">Title</label>
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Body</label>
          <textarea
            required
            rows={4}
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.is_published}
            onChange={(e) =>
              setForm({ ...form, is_published: e.target.checked })
            }
          />
          Published (visible on the website)
        </label>
        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded bg-green-800 px-4 py-2 font-semibold text-white"
          >
            {editingId === null ? "Create Notice" : "Save Changes"}
          </button>
          {editingId !== null && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm({ title: "", body: "", is_published: true });
              }}
              className="rounded border px-4 py-2 font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
        {error && <p className="text-red-700">{error}</p>}
      </form>

      <ul className="space-y-3">
        {notices.map((notice) => (
          <li key={notice.id} className="rounded-lg border p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold">{notice.title}</h3>
                <p className="mt-1 text-sm text-gray-700">{notice.body}</p>
                <p className="mt-2 text-xs text-gray-500">
                  {new Date(notice.created_at).toLocaleDateString("en-GB")} ·{" "}
                  {notice.is_published ? "Published" : "Draft"}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(notice)}
                  className="rounded border border-green-800 px-3 py-1 text-sm font-semibold text-green-800"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(notice.id)}
                  className="rounded border border-red-700 px-3 py-1 text-sm font-semibold text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}