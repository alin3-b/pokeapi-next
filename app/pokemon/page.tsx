"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PokemonMenuPage() {
    const [pokemons, setPokemons] = useState<any[]>([]);
    const [start, setStart] = useState(0);
    const [limit, setLimit] = useState(4);

    useEffect(() => {
        const updateLimit = () => {
            setLimit(window.innerWidth < 1024 ? 2 : 4);
        };

        updateLimit();
        window.addEventListener("resize", updateLimit);
        return () => window.removeEventListener("resize", updateLimit);
    }, []);

    useEffect(() => {
        async function loadPokemons() {
            const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=30");
            const data = await res.json();
            setPokemons(data.results);
        }
        loadPokemons();
    }, []);

    const next = () => {
        if (start + limit < pokemons.length) setStart(start + limit);
    };

    const prev = () => {
        if (start - limit >= 0) setStart(start - limit);
    };

    return (
        <div className="flex items-center gap-6 px-6 pb-12">

            {/* Flecha izquierda */}
            <button
                onClick={prev}
                className="text-3xl lg:text-4xl font-bold w-12 h-12 bg-red-400 text-white rounded-full shadow hover:bg-red-500 transition"
            >
                &lt;
            </button>

            {/* Cards */}
            <div
                className={`grid gap-6 flex-1 ${
                    limit === 2 ? "grid-cols-2" : "grid-cols-4"
                }`}
            >
                {pokemons
                    .slice(start, start + limit)
                    .map((pokemon, index) => {
                        const id = start + index + 1;

                        return (
                            <Link
                                href={`/pokemon/${id}`}
                                key={id}
                                className="relative bg-white/90 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform"
                            >
                                <Image
                                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`}
                                    alt={pokemon.name}
                                    width={300}
                                    height={300}
                                    className="w-full h-90 object-contain p-4 bg-gradient-to-t from-yellow-100 via-amber-100 to-red-200"
                                />

                                {/* Overlay */}
                                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur p-3 text-center">
                                    <h3 className="capitalize font-semibold text-gray-800">
                                        {pokemon.name}
                                    </h3>
                                    <p className="text-xs text-red-600">
                                        Pokédex #{id}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
            </div>

            {/* Flecha derecha */}
            <button
                onClick={next}
                className="text-3xl lg:text-4xl font-bold w-12 h-12 bg-red-400 text-white rounded-full shadow hover:bg-red-500 transition"
            >
                &gt;
            </button>
        </div>
    );
}
