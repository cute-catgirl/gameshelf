"use client";
import { SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";
import { addGame } from "@/lib/actions";

interface GameEditorProps {
    onAdded?: () => void;
}

export default function GameEditor({ onAdded }: GameEditorProps) {
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            setError("Please enter a game name.");
            return;
        }

        setIsSubmitting(true);
        setError("");

        const result = await addGame(trimmedTitle);

        if (!result.success) {
            setError(result.error || "Could not add the game.");
            setIsSubmitting(false);
            return;
        }

        setTitle("");
        setIsSubmitting(false);
        router.refresh();
        onAdded?.();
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
                    <div className="mt-3">
                        <Button type="submit" variant="confirm">
                            {isSubmitting ? "Adding..." : "Confirm"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}