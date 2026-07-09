import { SectionHeader } from "@/components";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-6 py-16 sm:px-10">
      <SectionHeader
        eyebrow="Next.js 16"
        title="Proyecto configurado con App Router, TypeScript y Tailwind"
        description="Base lista para construir UI reusable dentro de /src/components."
      />

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium text-zinc-900">Estructura sugerida</h2>
        <ul className="mt-4 space-y-2 text-zinc-600">
          <li>src/app: rutas con App Router</li>
          <li>src/components: componentes reutilizables</li>
          <li>src/components/ui: primitives y piezas visuales</li>
        </ul>
      </section>
    </main>
  );
}
