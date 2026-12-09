"use client";
import { SubmitEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";
import { addGame, getTags, updateGame } from "@/lib/actions";
import { Game, Tag } from "@/app/util";
import Input from "./Input";
import ProgressBar from "./ProgressBar";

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
    const [selectedTagIds, setSelectedTagIds] =
        useState<string[]>(initialTagIds);
    const [previewError, setPreviewError] = useState(false);
    const [tasksDone, setTasksDone] = useState(game?.tasks_done ?? 0);
    const [totalTasks, setTotalTasks] = useState(game?.total_tasks ?? 0);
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
            ? await updateGame(
                  game.id,
                  trimmedTitle,
                  trimmedCoverImage,
                  selectedTagIds,
                  tasksDone,
                  totalTasks,
              )
            : await addGame(
                  trimmedTitle,
                  trimmedCoverImage,
                  selectedTagIds,
                  tasksDone,
                  totalTasks,
              );

        if (!result.success) {
            setError(result.error || "Could not save the game.");
            setIsSubmitting(false);
            return;
        }

        setTitle("");
        setCoverImage("");
        setSelectedTagIds([]);
        setTasksDone(0);
        setTotalTasks(0);
        setIsSubmitting(false);
        router.refresh();
        onAdded?.();
        onSaved?.();
    }

    return (
        <div className="flex w-full gap-4">
            <div className="relative w-70 self-stretch shrink-0 overflow-hidden rounded-lg bg-slate-100">
                {coverImage && !previewError ? (
                    <img
                        src={coverImage}
                        alt={
                            title
                                ? `Cover preview for ${title}`
                                : "Game cover preview"
                        }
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
                    <Input
                        name="title"
                        label="Title"
                        value={title}
                        onChange={(event) => {
                            setTitle(event.target.value);
                            setError("");
                        }}
                        disabled={isSubmitting}
                    />

                    <fieldset className="mt-3">
                        <legend className="mb-1 font-medium">Tags</legend>
                        <div
                            className="h-32 w-full overflow-y-auto rounded-xl border border-slate-400 bg-slate-100 p-1"
                            aria-disabled={isSubmitting}
                        >
                            {availableTags.length > 0 ? (
                                availableTags.map((tag) => (
                                    <label
                                        key={tag.id}
                                        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-200 cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedTagIds.includes(
                                                tag.id,
                                            )}
                                            onChange={(event) => {
                                                setSelectedTagIds((current) =>
                                                    event.target.checked
                                                        ? [...current, tag.id]
                                                        : current.filter(
                                                              (id) =>
                                                                  id !== tag.id,
                                                          ),
                                                );
                                            }}
                                            disabled={isSubmitting}
                                            className="accent-blue-600"
                                        />
                                        <p className="text-sm">{tag.name}</p>
                                    </label>
                                ))
                            ) : (
                                <p className="px-2 py-2 text-sm text-slate-500">
                                    No tags available
                                </p>
                            )}
                        </div>
                    </fieldset>

                    <Input
                        name="cover_image"
                        label="Cover Image URL"
                        value={coverImage}
                        onChange={(event) => {
                            setCoverImage(event.target.value);
                            setPreviewError(false);
                            setError("");
                        }}
                        disabled={isSubmitting}
                    />

                    <label className="block mt-3 mb-1 font-medium">
                        Gameplay progress
                    </label>
                    <div className="flex items-center gap-2">
                        <input
                            aria-label="Tasks completed"
                            type="number"
                            min={0}
                            value={tasksDone}
                            onChange={(event) => {
                                const nextDone = Math.max(
                                    0,
                                    event.target.valueAsNumber || 0,
                                );
                                setTasksDone(Math.min(nextDone, totalTasks));
                            }}
                            className="w-20 border border-slate-400 bg-slate-100 hover:bg-slate-50 rounded-xl px-2 py-1"
                        />
                        <span>/</span>
                        {game ? (
                            <p
                                aria-label="Total tasks"
                                className="w-20 px-2 py-1"
                            >
                                {totalTasks}
                            </p>
                        ) : (
                            <input
                                aria-label="Total tasks"
                                type="number"
                                min={0}
                                value={totalTasks}
                                onChange={(event) => {
                                    const nextTotal = Math.max(
                                        0,
                                        event.target.valueAsNumber || 0,
                                    );
                                    setTotalTasks(nextTotal);
                                    setTasksDone((currentDone) =>
                                        Math.min(currentDone, nextTotal),
                                    );
                                }}
                                className="w-20 border border-slate-400 bg-slate-100 hover:bg-slate-50 rounded-xl px-2 py-1"
                            />
                        )}
                    </div>
                    <div className="w-full h-5 mt-2">
                        <ProgressBar done={tasksDone} total={totalTasks} />
                    </div>

                    {error && (
                        <p className="mt-2 text-sm text-red-600">{error}</p>
                    )}

                    <div className="mt-3">
                        <Button type="submit" style="confirm">
                            {isSubmitting
                                ? game
                                    ? "Saving..."
                                    : "Adding..."
                                : "Confirm"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
