"use client";
import { SubmitEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";
import { addGame, getTags, updateGame } from "@/lib/actions";
import { Game, Tag } from "@/app/util";

interface GameEditorProps {
    game?: Game;
    initialTagIds?: string[];
    onAdded?: () => void;
    onSaved?: () => void;
}

export default function GameEditor({
    game,
    initialTagIds = [],
    onAdded,
    onSaved,
}: GameEditorProps) {
    const [title, setTitle] = useState(game?.title ?? "");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [availableTags, setAvailableTags] = useState<Tag[]>([]);
    const [selectedTagIds, setSelectedTagIds] = useState<string[]>(initialTagIds);
    const router = useRouter();

    useEffect(() => {
        async function fetchTags() {
            setAvailableTags(await getTags());
        }

        fetchTags();
    }, []);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            setError("Please enter a game name.");
            return;
        }

        setIsSubmitting(true);
        setError("");

        const result = game
            ? await updateGame(game.id, trimmedTitle, selectedTagIds)
            : await addGame(trimmedTitle, selectedTagIds);

        if (!result.success) {
            setError(result.error || "Could not save the game.");
            setIsSubmitting(false);
            return;
        }

        setTitle("");
        setSelectedTagIds([]);
        setIsSubmitting(false);
        router.refresh();
        onAdded?.();
        onSaved?.();
    }

    return (
        <div style={{width:"100%", overflow:"hidden"}}>
            <div style={{width:"200px", float:"left"}}>

            </div>
            <div>
                <form onSubmit={handleSubmit} className="w-full">
                    <label htmlFor="game-name" className="block mb-1 font-medium">
                        Title
                    </label>
                    <input
                        id="game-name"
                        name="title"
                        type="text"
                        value={title}
                        onChange={(event) => {
                            setTitle(event.target.value);
                            setError("");
                        }}
                        disabled={isSubmitting}
                        className="w-full border border-slate-400 bg-slate-100 hover:bg-slate-50 rounded-xl px-2 py-1"
                    />
                    {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

                    <label htmlFor="game-tags" className="block mt-3 mb-1 font-medium">
                        Tags
                    </label>
                    <select
                        id="game-tags"
                        multiple
                        size={4}
                        value={selectedTagIds}
                        onChange={(event) => {
                            const options = event.target.options;
                            const value = Array.from(options)
                                .filter((option) => option.selected)
                                .map((option) => option.value);
                            setSelectedTagIds(value);
                        }}
                        disabled={isSubmitting}
                        className="w-full border border-slate-400 bg-slate-100 hover:bg-slate-50 rounded-xl px-2 py-1"
                    >
                        {availableTags.length > 0 ? availableTags.map((tag) => (
                            <option key={tag.id} value={tag.id}>
                                {tag.name}
                            </option>
                        )) : (
                            <option disabled>No tags available</option>
                        )}
                    </select>

                    {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                    
                    <div className="mt-3">
                        <Button type="submit" variant="confirm">
                            {isSubmitting ? (game ? "Saving..." : "Adding...") : "Confirm"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}