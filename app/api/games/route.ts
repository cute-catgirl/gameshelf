import { Game } from "@/app/util";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
    const supabase = await createClient();
    const { data: claimsData } = await supabase.auth.getClaims();
    const claims = claimsData?.claims;
    if (!claims?.sub) return NextResponse.json({ error: "You are not logged in"}, { status: 500 })

    const { data, error } = await supabase
        .from("game")
        .select()
        .eq("account_id", claims?.sub);
    
    if (error) {
        return NextResponse.json(
            { error: error }, { status: 500 }
        )
    }

    console.log(data);

    return NextResponse.json(data as Game[]);
}