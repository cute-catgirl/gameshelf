import { getGames } from "@/lib/actions";
import { Game } from "@/app/util";
import { GameCard } from "@/components/GameCard";

export default async function GameList() {
    const games:Game[] = await getGames();

    return (
        <div className="p-4 gap-2 flex flex-row flex-wrap">
            {games?.map((game, i) => (
                <GameCard
                    key={i}
                    game={game}
                />
            ))}
        </div>
    )
}