import GameList from "@/components/GameList";
import Header from "@/components/Header";
import { Game } from "./util";
import { getGames } from "@/lib/actions";
import FooterButton from "@/components/FooterButton";

export default function Home() {
    return (
        <div className="bg-blue-50 min-h-screen">
            <Header />
            <GameList />
            <FooterButton />
        </div>
    );
}
