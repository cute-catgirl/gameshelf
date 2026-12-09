import { Game } from "@/app/util";
import { GameCard } from "@/components/GameCard";
import { cookies } from "next/headers";

export default async function GameList() {
    const cookieStore = await cookies();
    const res = await fetch("http://localhost:3000/api/games", {
        headers: { Cookie: cookieStore.toString() },
    });
    const games: Game[] = await res.json();

    return (
        <div className="p-4 gap-2 flex flex-row flex-wrap">
            {games?.map((game, i) => (
                <GameCard key={i} game={game} />
            ))}
        </div>
    );
}
