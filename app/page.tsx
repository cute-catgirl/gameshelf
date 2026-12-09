import GameList from "@/components/GameList";
import Header from "@/components/Header";
import ModalTest from "@/components/ModalTest";

export default function Home() {
    return (
        <div className="bg-blue-50 min-h-screen">
            <Header />
            <ModalTest />
            <GameList />
        </div>
    );
}
