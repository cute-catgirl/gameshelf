import { createClient } from "@/lib/supabase/server";

export default async function Header() {
    const supabase = await createClient();
    const { data: claimsData } = await supabase.auth.getClaims();
    const claims = claimsData?.claims;
    console.log(claims?.sub);

    const { data: profile } = await supabase
        .from("profile")
        .select()
        .eq("id", claims?.sub)
        .single();

    console.log(profile);
    return (
        <div className="bg-white flex items-center p-2 border-b border-gray-200 shadow justify-between">
            <h1 className="text-xl font-medium">Gameshelf</h1>
            <button className="hover:bg-slate-100 p-1 rounded-full transition-all">
                {profile?.username}
            </button>
        </div>
    );
}
