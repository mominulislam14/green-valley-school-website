"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";

const classes = [
  "Play",
  "Nursery",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
];

export default function AdmissionPage() {
  const [form, setForm] = useState({
    student_name: "",
    guardian_name: "",
    phone: "",
    class_name: "Play",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/admissions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_name: form.student_name,
          guardian_name: form.guardian_name,
          phone: form.phone,
          class_name: form.class_name,
          message: form.message || null,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setForm({
        student_name: "",
        guardian_name: "",
        phone: "",
        class_name: "Play",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="max-w-xl">
      <h1 className="text-3xl font-bold text-green-800">Admission Form</h1>
      <p className="mt-3 text-gray-700">
        Admission period: December to January. Please fill in the form and
        our office will contact you.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Student Name</label>
          <input
            required
            value={form.student_name}
            onChange={(e) =>
              setForm({ ...form, student_name: e.target.value })
            }
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Guardian Name</label>
          <input
            required
            value={form.guardian_name}
            onChange={(e) =>
              setForm({ ...form, guardian_name: e.target.value })
            }
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Phone</label>
          <input
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded border px-3 py-2"
            placeholder="01XXXXXXXXX"
            minLength={11}
            maxLength={15}
            pattern="[0-9+]{11,15}"
            title="Please enter a valid phone number (11 to 15 digits)"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">
            Class for Admission
          </label>
          <select
            value={form.class_name}
            onChange={(e) => setForm({ ...form, class_name: e.target.value })}
            className="w-full rounded border px-3 py-2"
          >
            {classes.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">
            Message (optional)
          </label>
          <textarea
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded border px-3 py-2"
          />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded bg-green-800 px-4 py-2 font-semibold text-white disabled:opacity-60"
        >
          {status === "sending" ? "Submitting..." : "Submit Application"}
        </button>
        {status === "sent" && (
          <p className="text-green-800">
            Thank you. Your application has been received. Our office will
            contact you soon.
          </p>
        )}
        {status === "error" && (
          <p className="text-red-700">
            Sorry, the application could not be submitted. Please check the
            phone number and try again.
          </p>
        )}
      </form>
    </section>
  );
}
