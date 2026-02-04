import Image from "next/image";
import Link from "next/link";

interface PokemonPageProps {
    params: Promise<{
        id: string;
    }>;
}

const typeColors: Record<string, string> = {
    fire: "bg-red-400",
    water: "bg-blue-400",
    grass: "bg-green-400",
    electric: "bg-yellow-400",
    poison: "bg-purple-400",
    bug: "bg-lime-400",
    normal: "bg-gray-400",
    ground: "bg-amber-500",
    fairy: "bg-pink-400",
    fighting: "bg-orange-500",
    psychic: "bg-fuchsia-400",
    rock: "bg-stone-400",
    ghost: "bg-indigo-400",
    ice: "bg-cyan-300",
    dragon: "bg-violet-500",
};

export default async function PokemonDetailPage({ params }: PokemonPageProps) {
    const { id } = await params;

    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) throw new Error("Pokémon no encontrado");

    const pokemon = await res.json();

    return (
        <div className="max-w-3xl w-full bg-white/90 rounded-2xl shadow-xl p-6">

            {/* Volver */}
            <Link
                href="/pokemon"
                className="text-red-600 font-semibold hover:underline"
            >
                ⬅ Volver al menú
            </Link>

            <div className="grid lg:grid-cols-2 gap-8 mt-4 items-center">

                {/* Imagen */}
                <div className="text-center">
                    <Image
                        src={pokemon.sprites.other.dream_world.front_default}
                        alt={pokemon.name}
                        width={300}
                        height={300}
                        className="mx-auto"
                    />

                    <h1 className="text-3xl font-bold capitalize mt-4 text-gray-800">
                        {pokemon.name}
                    </h1>

                    <p className="text-gray-500">
                        Pokédex #{pokemon.id}
                    </p>
                </div>

                {/* Info */}
                <div className="space-y-6">

                    {/* Tipos */}
                    <div className="flex gap-3 flex-wrap">
                        {pokemon.types.map((type: any) => (
                            <span
                                key={type.type.name}
                                className={`px-4 py-1 rounded-full text-white text-sm font-semibold capitalize ${typeColors[type.type.name] || "bg-gray-400"}`}
                            >
                                {type.type.name}
                            </span>
                        ))}
                    </div>

                    {/* Stats */}
                    <div>
                        <h2 className="text-xl font-semibold mb-3 text-gray-700">
                            Estadísticas
                        </h2>

                        <div className="grid grid-cols-2 gap-3">
                            {pokemon.stats.map((stat: any) => (
                                <div
                                    key={stat.stat.name}
                                    className="flex justify-between bg-yellow-100 rounded-lg px-4 py-2"
                                >
                                    <span className="capitalize text-sm">
                                        {stat.stat.name}
                                    </span>
                                    <span className="font-bold text-red-600">
                                        {stat.base_stat}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
