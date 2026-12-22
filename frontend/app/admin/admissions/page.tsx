"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";

type Admission = {
  id: number;
  student_name: string;
  guardian_name: string;
  phone: string;
  class_name: string;
  message: string | null;
  status: string;
  created_at: string;
};

const statusOptions = [
  { value: "new", label: "New" },
  { value: "seen", label: "Seen" },
  { value: "admitted", label: "Admitted" },
  { value: "rejected", label: "Rejected" },
];

export default function AdminAdmissionsPage() {
  const router = useRouter();
  const [admissions, setAdmissions] = useState<Admission[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAdmissions = useCallback(async () => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    try {
      const res = await fetch(`${API_URL}/admin/admissions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Unauthorized");
      setAdmissions(await res.json());
    } catch {
      localStorage.removeItem("admin_token");
      router.push("/admin/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadAdmissions();
  }, [loadAdmissions]);

  async function changeStatus(id: number, status: string) {
    const token = localStorage.getItem("admin_token");
    await fetch(`${API_URL}/admin/admissions/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    await loadAdmissions();
  }

  if (loading) {
    return <p className="text-gray-700">Loading applications...</p>;
  }

  return (
    <section className="space-y-6">
      <div>
        <Link href="/admin" className="text-sm font-medium text-green-800">
          ← Back to dashboard
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-green-800">
          Admission Applications
        </h1>
      </div>

      {admissions.length === 0 ? (
        <p className="text-gray-700">No application received yet.</p>
      ) : (
        <ul className="space-y-3">
          {admissions.map((admission) => (
            <li key={admission.id} className="rounded-lg border p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold">
                    {admission.student_name} — {admission.class_name}
                  </h2>
                  <p className="mt-1 text-sm text-gray-700">
                    Guardian: {admission.guardian_name} · Phone:{" "}
                    {admission.phone}
                  </p>
                  {admission.message && (
                    <p className="mt-1 text-sm text-gray-700">
                      Message: {admission.message}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-gray-500">
                    Applied on{" "}
                    {new Date(admission.created_at).toLocaleDateString(
                      "en-GB"
                    )}
                  </p>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Status
                  </label>
                  <select
                    value={admission.status}
                    onChange={(e) =>
                      changeStatus(admission.id, e.target.value)
                    }
                    className="rounded border px-3 py-2 text-sm"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}