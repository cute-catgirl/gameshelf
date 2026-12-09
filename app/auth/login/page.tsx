import LoginForm from "@/components/auth/LoginForm";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function LoginPage() {
    const supabase = await createClient();
    const { data: claimsData } = await supabase.auth.getClaims();
    const claims = claimsData?.claims;
    if (claims) {
        redirect("/");
    }
    return (
        <div className="min-w-screen min-h-screen flex items-center justify-center bg-from bg-linear-to-b from-blue-50 to-blue-100">
            <div className="w-md shadow-md rounded-lg p-8 bg-white">
                <h1 className="text-2xl font-semibold mb-4">Log in</h1>
                <LoginForm />
            </div>
        </div>
    );
}
