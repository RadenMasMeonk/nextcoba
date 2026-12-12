"use client";

import { useState } from "react";

type HaloResponse = {
  pesan: string;
  waktu: string;
};

export default function HaloApi() {
  const [data, setData] = useState<HaloResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function ambilData() {
    setLoading(true);
    try {
      const res = await fetch("/api/halo");
      const json: HaloResponse = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 text-zinc-900 space-y-3">
      <p className="text-sm text-zinc-600">
        Klik tombol di bawah untuk memanggil API backend{" "}
        <code className="rounded bg-zinc-100 px-1 py-0.5">/api/halo</code>:
      </p>
      <button
        onClick={ambilData}
        disabled={loading}
        className="rounded bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50"
      >
        {loading ? "Mengambil..." : "Ambil Data dari API"}
      </button>

      {data && (
        <div className="rounded bg-zinc-100 p-3 text-sm">
          <p>
            <strong>Pesan:</strong> {data.pesan}
          </p>
          <p>
            <strong>Waktu server:</strong> {data.waktu}
          </p>
        </div>
      )}
    </div>
  );
}
