// a singular file that handles most of the direct interactions with the database outside of setting up auth
// meant to make the code in components easier to understand and reduce repeated code

"use server";
import { createClient } from "@/lib/supabase/server";
import { Game, Tag } from "@/app/util";
import { revalidatePath } from "next/cache";

// GAME
// add a game
export async function addGame(
    title: string,
    coverImage: string,
    tagIds: string[] = [],
    tasksDone: number = 0,
    totalTasks: number = 0,
) {
    const supabase = await createClient();
    const { data: claimsData } = await supabase.auth.getClaims();
    const accountId = claimsData?.claims?.sub;

    const { data, error } = await supabase
        .from("game")
        .insert({
            account_id: accountId,
            title,
            cover_image: coverImage,
            tasks_done: tasksDone,
            total_tasks: totalTasks,
        })
        .select()
        .single();

    if (error) {
        console.error("Database update failed:", error.message);
        return { success: false, error: error.message };
    }

    if (tagIds.length > 0) {
        const { error: tagError } = await supabase
            .from("game_tag")
            .insert(tagIds.map((tagId) => ({
                game_id: data.id,
                tag_id: tagId,
            })));

        if (tagError) {
            console.error("Tag update failed:", tagError.message);
            return { success: false, error: tagError.message };
        }
    }

    revalidatePath("/");
    return { success: true, data };
}
// update a game
export async function updateGame(
    id: string,
    title: string,
    coverImage: string,
    tagIds: string[] = [],
    tasksDone: number = 0,
    totalTasks: number = 0,
) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("game")
        .update({
            title,
            cover_image: coverImage,
            tasks_done: tasksDone,
            total_tasks: totalTasks,
        })
        .eq("id", id)
        .select()
        .single();

    if (error) {
        console.error("Database update failed:", error.message);
        return { success: false, error: error.message };
    }

    const { error: deleteTagsError } = await supabase
        .from("game_tag")
        .delete()
        .eq("game_id", id);

    if (deleteTagsError) {
        console.error("Tag update failed:", deleteTagsError.message);
        return { success: false, error: deleteTagsError.message };
    }

    if (tagIds.length > 0) {
        const { error: insertTagsError } = await supabase
            .from("game_tag")
            .insert(tagIds.map((tagId) => ({
                game_id: id,
                tag_id: tagId,
            })));

        if (insertTagsError) {
            console.error("Tag update failed:", insertTagsError.message);
            return { success: false, error: insertTagsError.message };
        }
    }

    revalidatePath("/");
    return { success: true, data };
}
// delete a game
export async function deleteGame(id: string, _formData: FormData) {
    const supabase = await createClient();
    const { error } = await supabase
        .from("game")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Database update failed:", error.message);
        throw new Error(error.message);
    }

    revalidatePath("/");
}
// get a single game
export async function getGame(id: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("game")
        .select()
        .eq("id", id)
        .single();

    if (error) {
        console.log(error);
    }

    return data as Game;
}

// get all games of a user
export async function getGames() {
    const supabase = await createClient();

    const { data: claimsData } = await supabase.auth.getClaims();
    const claims = claimsData?.claims;
    console.log(claims?.sub);

    const { data, error } = await supabase
        .from("game")
        .select()
        .eq("account_id", claims?.sub);

    if (error) {
        console.log(error);
    }

    return data as Game[];
}

// TAG
// get all the user's tags in the database
export async function getTags() {
    const supabase = await createClient();

    const { data: claimsData } = await supabase.auth.getClaims();
    const claims = claimsData?.claims;
    console.log(claims?.sub);

    const { data, error } = await supabase
        .from("tag")
        .select()
        .or(`account_id.eq.${claims?.sub},account_id.is.null`);

    if (error) {
        console.log(error);
    }

    return data as Tag[];
}
// get tags of a particular game
export async function getTagsOfGame(game_id: string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("tag")
        .select(`
            id,
            name,
            color,
            game_tag!inner (game_id)
        `)
        .eq("game_tag.game_id", game_id);

    if (error) {
        console.log(error);
    }

    return data as Tag[];
}