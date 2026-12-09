// a singular file that handles most of the direct interactions with the database outside of setting up auth
// meant to make the code in components easier to understand and reduce repeated code

"use server";
import { createClient } from "@/lib/supabase/server";
import { Game, Tag } from "@/app/util";

// GAME
// add a game
export async function addGame(
    newGame: Game,
    account_id: string,
) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("game")
        .insert({
            account_id: account_id,
            title: newGame.title,
        })
        .select();

    if (error) {
        console.error("Database update failed:", error.message);
        return { success: false, error: error.message };
    }
    return { success: true, data };
}
// update a game
export async function updateGame(
    id: string,
    newGame: Game,
) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("game")
        .update(newGame)
        .eq("id", id)
        .select();

    if (error) {
        console.error("Database update failed:", error.message);
        return { success: false, error: error.message };
    }
    return { success: true, data };
}
// delete a game
export async function deleteGame(id: string) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("game")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Database update failed:", error.message);
        return { success: false, error: error.message };
    }
    return { success: true, data };
}
// get a single game
export async function getGame(id:string) {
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
        .eq("account_id", claims?.sub);
    
    if (error) {
        console.log(error);
    }

    return data as Tag[];
}
// get tags of a particular game
export async function getTagsOfGame(game_id:string) {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("tag")
        .select(`
            id,
            name,
            color,
            game_tag!inner (game_id)
        `)
        .eq("game_tag.game_id", game_id)
    
    if (error) {
        console.log(error);
    }

    return data as Tag[];
}