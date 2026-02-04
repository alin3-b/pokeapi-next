import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-3xl font-bold mb-4">
        Pokédex con Next.js
      </h1>

      <p className="mb-6 text-gray-600">
        Proyecto usando PokéAPI y rutas dinámicas
      </p>

      <Link
        href="/pokemon"
        className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
      >
        Ver Pokémon
      </Link>
    </main>
  );
}
