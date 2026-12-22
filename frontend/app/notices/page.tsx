import { Suspense } from "react";
import { API_URL } from "@/lib/api";

type Notice = {
  id: number;
  title: string;
  body: string;
  is_published: boolean;
  created_at: string;
};

async function getNotices(): Promise<Notice[]> {
  try {
    const res = await fetch(`${API_URL}/notices`, { cache: "no-store" });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

async function NoticeList() {
  const notices = await getNotices();

  if (notices.length === 0) {
    return <p className="mt-3 text-gray-700">No notice published yet.</p>;
  }

  return (
    <ul className="mt-4 space-y-3">
      {notices.map((notice) => (
        <li key={notice.id} className="rounded-lg border p-4">
          <h2 className="font-semibold">{notice.title}</h2>
          <p className="mt-1 text-sm text-gray-700">{notice.body}</p>
          <p className="mt-2 text-xs text-gray-500">
            {new Date(notice.created_at).toLocaleDateString("en-GB")}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function NoticesPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold text-green-800">Notices</h1>
      <Suspense
        fallback={<p className="mt-3 text-gray-700">Loading notices...</p>}
      >
        <NoticeList />
      </Suspense>
    </section>
  );
}