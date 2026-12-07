import LoginForm from "@/app/components/auth/LoginForm";

export default function LoginPage() {
    return (
        <div className="min-w-screen min-h-screen flex items-center justify-center bg-from bg-linear-to-b from-blue-50 to-blue-100">
            <div className="w-md shadow-md rounded-lg p-8 bg-white">
                <h1 className="text-2xl font-semibold mb-4">Log in</h1>
                <LoginForm />
            </div>
        </div>
    );
}
