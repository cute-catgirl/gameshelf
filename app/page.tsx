import { Game, Tag } from "@/app/util";
import { GameCard } from "@/components/GameCard";
import GameList from "@/components/GameList";
import Header from "@/components/Header";

// const testGame: Game = {
//     id: "outerwilds",
//     title: "Outer Wilds",
//     cover_image:
//         "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/753640/library_600x900.jpg",
// };

// const testGame2: Game = {
//     id: "ancientdungeon",
//     title: "Ancient Dungeon VR",
//     cover_image:
//         "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1125240/9fdf25360546b9dac0709bde8b4c39ba9562699b/library_capsule.jpg",
// };

const testTags: Tag[] = [
    {
        id: "completed",
        name: "Completed",
        color: "#269a47",
    },
    {
        id: "puzzle",
        name: "Puzzle",
        color: "#406eff",
    },
];

const testTags2: Tag[] = [
    {
        id: "inprogress",
        name: "In Progress",
        color: "#ff4040",
    },
    {
        id: "roguelike",
        name: "Roguelike",
        color: "#7400e3",
    },
    {
        id: "vr",
        name: "Virtual Reality",
        color: "#0014e3",
    },
];

export default function Home() {
    return (
        <div>
            <Header />
            <div className="p-4 flex gap-2">
                <GameList />
                {/* <GameCard game={testGame} tags={testTags} />
                <GameCard game={testGame2} tags={testTags2} /> */}
            </div>
        </div>
    );
}
