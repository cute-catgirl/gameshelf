import SignupForm from "@/app/components/auth/SignupForm";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
    return (
        <div className="min-w-screen min-h-screen flex items-center justify-center bg-from bg-linear-to-b from-blue-50 to-blue-100">
            <div className="w-md shadow-md rounded-lg p-8 bg-white">
                <h1 className="text-2xl font-semibold mb-4">Sign up</h1>
                <SignupForm />
            </div>
        </div>
    );
}
