"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 text-zinc-900">
      <p className="mb-3 text-sm text-zinc-600">
        Komponen ini memakai <code className="rounded bg-zinc-100 px-1 py-0.5">&quot;use client&quot;</code>
      </p>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCount(count - 1)}
          className="rounded bg-zinc-200 px-3 py-1 text-sm font-medium hover:bg-zinc-300"
        >
          -
        </button>
        <span className="min-w-8 text-center text-lg font-bold">{count}</span>
        <button
          onClick={() => setCount(count + 1)}
          className="rounded bg-zinc-900 px-3 py-1 text-sm font-medium text-white hover:bg-zinc-700"
        >
          +
        </button>
      </div>
    </div>
  );
}
