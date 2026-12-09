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
    const [coverImage, setCoverImage] = useState(game?.cover_image ?? "");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [availableTags, setAvailableTags] = useState<Tag[]>([]);
    const [selectedTagIds, setSelectedTagIds] = useState<string[]>(initialTagIds);
    const [previewError, setPreviewError] = useState(false);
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
        const trimmedCoverImage = coverImage.trim();

        if (!trimmedTitle) {
            setError("Please enter a game name.");
            return;
        }

        if (!trimmedCoverImage) {
            setError("Please enter an image URL.");
            return;
        }

        setIsSubmitting(true);
        setError("");

        const result = game
            ? await updateGame(game.id, trimmedTitle, trimmedCoverImage, selectedTagIds)
            : await addGame(trimmedTitle, trimmedCoverImage, selectedTagIds);

        if (!result.success) {
            setError(result.error || "Could not save the game.");
            setIsSubmitting(false);
            return;
        }

        setTitle("");
        setCoverImage("");
        setSelectedTagIds([]);
        setIsSubmitting(false);
        router.refresh();
        onAdded?.();
        onSaved?.();
    }

    return (
        <div className="flex w-full gap-4">
            <div className="relative w-50 self-stretch shrink-0 overflow-hidden rounded-lg bg-slate-100">
                {coverImage && !previewError ? (
                    <img
                        src={coverImage}
                        alt={title ? `Cover preview for ${title}` : "Game cover preview"}
                        onError={() => setPreviewError(true)}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                ) : (
                    <div className="absolute inset-0 flex h-full w-full items-center justify-center text-sm text-slate-400">
                        Cover preview
                    </div>
                )}
            </div>
            <div className="min-w-0 flex-1">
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

                    <label htmlFor="cover-image" className="block mt-3 mb-1 font-medium">
                        Image URL
                    </label>
                    <input
                        id="cover-image"
                        name="cover_image"
                        type="url"
                        value={coverImage}
                        onChange={(event) => {
                            setCoverImage(event.target.value);
                            setPreviewError(false);
                            setError("");
                        }}
                        disabled={isSubmitting}
                        className="w-full border border-slate-400 bg-slate-100 hover:bg-slate-50 rounded-xl px-2 py-1"
                    />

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