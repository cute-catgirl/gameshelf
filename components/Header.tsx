import { createClient } from "@/lib/supabase/server";
import LinkButton from "./LinkButton";
import Button from "./Button";
import ProfileModal from "./ProfileMenu";
import ProfileMenu from "./ProfileMenu";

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

    return (
        <div className="bg-white flex items-center p-2 border-b border-gray-200 shadow justify-between">
            <h1 className="text-xl font-medium">Gameshelf</h1>
            <ProfileMenu username={profile?.username}></ProfileMenu>
        </div>
    );
}
