import { Suspense } from "react";
import Link from "next/link";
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

async function LatestNotices() {
  const notices = await getNotices();
  const latest = notices.slice(0, 3);

  if (latest.length === 0) {
    return <p className="mt-3 text-gray-700">No notice published yet.</p>;
  }

  return (
    <ul className="mt-4 space-y-3">
      {latest.map((notice) => (
        <li key={notice.id} className="rounded-lg border p-4">
          <h3 className="font-semibold">{notice.title}</h3>
          <p className="mt-1 text-sm text-gray-700">{notice.body}</p>
          <p className="mt-2 text-xs text-gray-500">
            {new Date(notice.created_at).toLocaleDateString("en-GB")}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="rounded-lg bg-green-50 p-8">
        <h1 className="text-3xl font-bold text-green-800">
          Welcome to Green Valley School
        </h1>
        <p className="mt-3 max-w-2xl text-gray-700">
          A caring school in Rangpur for Play to Class 10, focused on strong
          basics, discipline and regular communication with guardians.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/admission"
            className="rounded bg-green-800 px-4 py-2 font-semibold text-white"
          >
            Apply for Admission
          </Link>
          <Link
            href="/notices"
            className="rounded border border-green-800 px-4 py-2 font-semibold text-green-800"
          >
            See Notices
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold text-green-800">Classes</h2>
          <p className="mt-1 text-sm text-gray-700">Play to Class 10</p>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold text-green-800">Monthly Fee</h2>
          <p className="mt-1 text-sm text-gray-700">BDT 800–2,500 by class</p>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold text-green-800">Admission Period</h2>
          <p className="mt-1 text-sm text-gray-700">December to January</p>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold text-green-800">Office Hours</h2>
          <p className="mt-1 text-sm text-gray-700">09:00–16:00, Friday closed</p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-green-800">Latest Notices</h2>
        <Suspense fallback={<p className="mt-3 text-gray-700">Loading notices...</p>}>
          <LatestNotices />
        </Suspense>
      </section>
    </div>
  );
}