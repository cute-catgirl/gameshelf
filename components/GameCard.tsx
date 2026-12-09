import { getTagsOfGame } from "@/lib/actions";
import Image from "next/image";
import { Game, Tag } from "@/app/util";
import { Pill } from "./Pill";
import GameCardActions from "./GameCardActions";
import ProgressBar from "@/components/ProgressBar";

interface GameCardProps {
    game: Game;
}

export async function GameCard({ game }: GameCardProps) {
    const tags: Tag[] = await getTagsOfGame(game.id);

    const isValidUrl = (urlString: string | URL) => {
        try {
            new URL(urlString);
            return true;
        } catch {
            return false;
        }
    };

    return (
        <div className="border relative border-slate-200 w-3xs h-100 flex flex-col rounded-lg overflow-hidden shadow-sm bg-white group hover:bg-slate-50 transition-all">
            <div className="relative w-full h-full">
                {isValidUrl(game.cover_image) && (
                    <Image
                        src={game.cover_image}
                        alt={"Cover image for " + game.title}
                        fill={true}
                        className="object-cover object-top group-hover:brightness-90 transition-all"
                    />
                )}
                <GameCardActions game={game} tags={tags} />
            </div>
            <div></div>
            <div className="px-2 pb-3">
                <h1 className="text-lg font-medium py-1">{game.title}</h1>
                <div className="flex gap-2 pb-2 flex-wrap">
                    {tags.map((tag) => (
                        <Pill color={tag.color} key={tag.id} fontSize={14}>
                            {tag.name}
                        </Pill>
                    ))}
                </div>
                {/* progress bar does not appear if the game's total_tasks is zero */}
                {game.total_tasks > 0 && (
                    <div>
                        <h2>
                            progress: {game.tasks_done}/{game.total_tasks}
                        </h2>
                        <div className="w-full h-5">
                            <ProgressBar
                                done={game.tasks_done}
                                total={game.total_tasks}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
