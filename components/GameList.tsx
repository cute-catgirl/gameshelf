import { getGames, getTags } from "@/lib/actions";
import { Game, Tag } from "@/app/util";
import { GameCard } from "@/components/GameCard";

// const testTags: Tag[] = [
//     {
//         id: "completed",
//         name: "Completed",
//         color: "#269a47",
//     },
//     {
//         id: "puzzle",
//         name: "Puzzle",
//         color: "#406eff",
//     },
// ];

export default async function GameList() {
    const games:Game[] = await getGames();
    const tags:Tag[] = await getTags();

    return (
        <div className="p-4 gap-2 flex flex-row flex-wrap">
            {games?.map((game, i) => (
                <GameCard
                    key={i}
                    game={game}
                    tags={tags}
                />
            ))}
        </div>
    )
}