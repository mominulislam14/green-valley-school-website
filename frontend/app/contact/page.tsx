"use client";

import { useState } from "react";
import { API_URL } from "@/lib/api";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API_URL}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email || null,
          message: form.message,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold text-green-800">Contact Us</h1>
        <p className="mt-3 text-gray-700">
          Green Valley School, Rangpur, Bangladesh
        </p>
        <p className="text-gray-700">Phone: 01XXXXXXXXX</p>
        <p className="text-gray-700">Email: info@greenvalleyschool.example</p>
        <p className="text-gray-700">Office hours: 09:00–16:00, Friday closed</p>
      </section>

      <section className="max-w-xl">
        <h2 className="text-2xl font-bold text-green-800">Send a Message</h2>
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Your Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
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
              minLength={11}
              maxLength={15}
              pattern="[0-9+]{11,15}"
              title="Please enter a valid phone number (11 to 15 digits)"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              Email (optional)
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded border px-3 py-2"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Message</label>
            <textarea
              required
              rows={4}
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
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && (
            <p className="text-green-800">
              Thank you. Your message has been received.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-700">
              Sorry, the message could not be sent. Please try again.
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
