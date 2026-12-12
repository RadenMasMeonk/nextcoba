"use client";

import { useState } from "react";

export default function FormSapaan() {
  const [nama, setNama] = useState("");
  const [balasan, setBalasan] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nama.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/halo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama }),
      });
      const json = await res.json();
      setBalasan(json.balasan);
      setNama("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 text-zinc-900 space-y-3">
      <p className="text-sm font-medium">Kirim Data ke Backend (POST /api/halo)</p>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Masukkan namamu..."
          className="flex-1 rounded border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
        >
          {loading ? "Mengirim..." : "Kirim"}
        </button>
      </form>

      {balasan && (
        <p className="rounded bg-zinc-100 p-3 text-sm text-zinc-800">{balasan}</p>
      )}
    </div>
  );
}
