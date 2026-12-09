import GameList from "@/components/GameList";
import Header from "@/components/Header";

export default function Home() {
    return (
        <div className="bg-blue-50 min-h-screen">
            <Header />
            <GameList />
        </div>
    );
}
