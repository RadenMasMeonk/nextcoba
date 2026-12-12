import Counter from "./components/Counter";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Halaman Home (/)</h1>
      <p className="text-zinc-600">
        Ini isi dari <code className="rounded bg-zinc-200 px-1.5 py-0.5">app/page.tsx</code> (Server Component).
      </p>
      <p className="text-zinc-600">
        Coba klik menu <strong>About</strong> di navbar atas. Perhatikan navbar dan
        footer tetap sama, hanya bagian tengah ini yang berubah.
      </p>

      <Counter />
    </div>
  );
}
