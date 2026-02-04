import Image from "next/image";

export default function PokemonLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-red-100 via-yellow-50 to-red-200 flex flex-col">

            <header className="text-center py-4">
                <Image
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/International_Pok%C3%A9mon_logo.svg/960px-International_Pok%C3%A9mon_logo.svg.png"
                    alt="Pokemon Logo"
                    width={560}
                    height={560}
                    className="mx-auto"
                />
            </header>

            {/* CONTENIDO */}
            <main className="flex-1 flex items-center justify-center px-4">
                {children}
            </main>

        </div>
    );
}
