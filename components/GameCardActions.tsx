"use client";

import { useState } from "react";
import { deleteGame } from "@/lib/actions";
import { Game, Tag } from "@/app/util";
import GameCardButton from "./GameCardButton";
import Modal from "./Modal";
import CloseButton from "./CloseButton";
import GameEditor from "./GameEditor";

interface GameCardActionsProps {
    game: Game;
    tags: Tag[];
}

export default function GameCardActions({ game, tags }: GameCardActionsProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);

    return (
        <>
            <div className="absolute top-2 right-2 z-20 flex gap-1">
                <GameCardButton
                    type="button"
                    onClick={() => setIsEditOpen(true)}
                >
                    ✎
                </GameCardButton>

                <form action={deleteGame.bind(null, game.id)}>
                    <GameCardButton type="submit" variant="delete">
                        ×
                    </GameCardButton>
                </form>
            </div>

            <Modal isOpen={isEditOpen}>
                <div className="flex items-baseline gap-2">
                    <h1 className="w-full text-2xl">Edit game</h1>
                    <CloseButton onClick={() => setIsEditOpen(false)}>×</CloseButton>
                </div>
                {isEditOpen && (
                    <GameEditor
                        game={game}
                        initialTagIds={tags.map((tag) => tag.id)}
                        onSaved={() => setIsEditOpen(false)}
                    />
                )}
            </Modal>
        </>
    );
}
