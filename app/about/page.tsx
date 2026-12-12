import HaloApi from "../components/HaloApi";
import FormSapaan from "../components/FormSapaan";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Halaman About (/about)</h1>
      <p className="text-zinc-600">
        Ini isi dari <code className="rounded bg-zinc-200 px-1.5 py-0.5">app/about/page.tsx</code>.
      </p>
      <p className="text-zinc-600">
        Next.js otomatis membuat rute <strong>/about</strong> hanya dari nama folder
        tanpa perlu konfigurasi React Router.
      </p>

      <HaloApi />
      <FormSapaan />
    </div>
  );
}
