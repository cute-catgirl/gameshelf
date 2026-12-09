"use client";

import { useState } from "react";
import { deleteGame } from "@/lib/actions";
import { Game, Tag } from "@/app/util";
import Modal from "./Modal";
import GameEditor from "./GameEditor";
import Button from "./Button";
import { X, Edit } from "lucide-react";

interface GameCardActionsProps {
    game: Game;
    tags: Tag[];
}

export default function GameCardActions({ game, tags }: GameCardActionsProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);

    return (
        <>
            <div className="absolute top-2 right-2 z-20 flex gap-1">
                <Button square onClick={() => setIsEditOpen(true)}>
                    <Edit size={16}></Edit>
                </Button>

                <form action={deleteGame.bind(null, game.id)}>
                    <Button type="submit" style="danger" square>
                        <X size={16}></X>
                    </Button>
                </form>
            </div>

            <Modal isOpen={isEditOpen}>
                <div className="flex items-baseline justify-between gap-2">
                    <h1 className="text-2xl">Edit game</h1>
                    <Button
                        style="danger"
                        square
                        onClick={() => setIsEditOpen(false)}
                    >
                        <X size={16}></X>
                    </Button>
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
