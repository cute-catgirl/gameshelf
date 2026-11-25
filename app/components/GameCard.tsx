import Image from "next/image";
import { Game, Tag } from "../util";
import { Pill } from "./Pill";

interface GameCardProps {
    game: Game
    tags: Tag[]
}

export function GameCard({game, tags}: GameCardProps) {
    return <div className="border border-slate-200 w-3xs h-100 flex flex-col rounded-lg overflow-hidden shadow-md bg-white">
        <div className="relative w-full h-full">
            <Image src={game.coverImage || ""} alt={game.title} fill={true} className="object-cover object-top" />
        </div>
        <div className="px-2">
            <h1 className="text-lg font-medium py-1">{game.title}</h1>
            <div className="flex gap-2 pb-2 flex-wrap">
                {tags.map((tag) => (
                    <Pill color={tag.color} key={tag.id} fontSize={14}>{tag.name}</Pill>
                ))}
            </div>
        </div>
    </div>
}