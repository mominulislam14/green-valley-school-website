"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";

type Admin = {
  id: number;
  name: string;
  email: string;
};

type Counts = {
  notices: number;
  admissions: number;
  messages: number;
  unreadMessages: number;
  newAdmissions: number;
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    const headers = { Authorization: `Bearer ${token}` };

    async function load() {
      try {
        const [meRes, noticesRes, admissionsRes, messagesRes] =
          await Promise.all([
            fetch(`${API_URL}/auth/me`, { headers }),
            fetch(`${API_URL}/admin/notices`, { headers }),
            fetch(`${API_URL}/admin/admissions`, { headers }),
            fetch(`${API_URL}/admin/messages`, { headers }),
          ]);
        if (!meRes.ok) throw new Error("Unauthorized");
        const me = await meRes.json();
        const notices = await noticesRes.json();
        const admissions = await admissionsRes.json();
        const messages = await messagesRes.json();
        setAdmin(me);
        setCounts({
          notices: notices.length,
          admissions: admissions.length,
          messages: messages.length,
          unreadMessages: messages.filter(
            (m: { is_read: boolean }) => !m.is_read
          ).length,
          newAdmissions: admissions.filter(
            (a: { status: string }) => a.status === "new"
          ).length,
        });
      } catch {
        localStorage.removeItem("admin_token");
        router.push("/admin/login");
      }
    }
    load();
  }, [router]);

  function handleLogout() {
    localStorage.removeItem("admin_token");
    router.push("/admin/login");
  }

  if (!admin || !counts) {
    return <p className="text-gray-700">Loading dashboard...</p>;
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-green-800">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="rounded border border-green-800 px-4 py-2 font-semibold text-green-800"
        >
          Logout
        </button>
      </div>
      <p className="mt-4 text-gray-700">
        Welcome, {admin.name} ({admin.email})
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link href="/admin/notices" className="rounded-lg border p-5 hover:bg-green-50">
          <p className="text-sm text-gray-600">Total Notices</p>
          <p className="mt-1 text-3xl font-bold text-green-800">
            {counts.notices}
          </p>
          <p className="mt-2 text-sm font-medium text-green-800">
            Manage notices →
          </p>
        </Link>
        <Link href="/admin/admissions" className="rounded-lg border p-5 hover:bg-green-50">
          <p className="text-sm text-gray-600">Admission Applications</p>
          <p className="mt-1 text-3xl font-bold text-green-800">
            {counts.admissions}
          </p>
          <p className="mt-2 text-sm font-medium text-green-800">
            {counts.newAdmissions} new · View applications →
          </p>
        </Link>
        <Link href="/admin/messages" className="rounded-lg border p-5 hover:bg-green-50">
          <p className="text-sm text-gray-600">Contact Messages</p>
          <p className="mt-1 text-3xl font-bold text-green-800">
            {counts.messages}
          </p>
          <p className="mt-2 text-sm font-medium text-green-800">
            {counts.unreadMessages} unread · View messages →
          </p>
        </Link>
      </div>
    </section>
  );
}