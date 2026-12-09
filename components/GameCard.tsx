import { getTagsOfGame } from "@/lib/actions";
import Image from "next/image";
import { Game, Tag } from "@/app/util";
import { Pill } from "./Pill";
import GameCardDeleteButton from "./GameCardDeleteButton";
import { deleteGame } from "@/lib/actions";

interface GameCardProps {
    game: Game;
}

export async function GameCard({ game }: GameCardProps) {
    const tags:Tag[] = await getTagsOfGame(game.id);
    return (
        <div className="border relative border-slate-200 w-3xs h-100 flex flex-col rounded-lg overflow-hidden shadow-sm bg-white group hover:bg-slate-50 transition-all">
            <div className="relative w-full h-full">
                <Image
                    src={game.cover_image || ""}
                    alt={"Cover image for " + game.title}
                    fill={true}
                    className="object-cover object-top group-hover:brightness-90 transition-all"
                />
                <form
                    action={deleteGame.bind(null, game.id)}
                    className="absolute top-2 right-2 z-20"
                >
                    <GameCardDeleteButton type="submit">
                        ×
                    </GameCardDeleteButton>
                </form>
            </div>
            <div className="px-2">
                <h1 className="text-lg font-medium py-1">{game.title}</h1>
                <div className="flex gap-2 pb-2 flex-wrap">
                    {tags.map((tag) => (
                        <Pill color={tag.color} key={tag.id} fontSize={14}>
                            {tag.name}
                        </Pill>
                    ))}
                </div>
            </div>
        </div>
    );
}
