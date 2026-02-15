
"use client";

import { supabase } from "@/lib/supabaseClient";

export default function AuthButton({ user }: any) {

    const redirectUrl = process.env.NEXT_PUBLIC_APP_URL;

    const signIn = async () => {
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: redirectUrl }
        });
    };

    const signOut = async () => {
        await supabase.auth.signOut();
        window.location.reload();
    };

    if (user) {
        return (
            <div className="flex items-center gap-4 bg-gray-100 p-4 rounded-lg shadow">

                {/* User Info */}
                <div className="flex flex-col">
                    <span className="font-semibold">
                        {user.user_metadata?.full_name || "User"}
                    </span>
                    {/* <span className="text-sm text-gray-600">
                        {user.email}
                    </span> */}
                </div>

                {/* Logout Button */}
                <button
                    onClick={signOut}
                    className="ml-auto bg-red-500 text-white px-3 py-1.5 rounded-md hover:bg-red-600 transition text-sm"
                >
                    Logout
                </button>
            </div>
        );
    }

    return (

        <button
            onClick={signIn}
            className="flex items-center gap-3 bg-white border border-gray-300 text-gray-800 px-5 py-2.5 rounded-lg hover:bg-gray-50 transition font-medium"
        >
            <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M21.35 11.1H12v2.8h5.35c-.23 1.4-1.68 4.1-5.35 4.1-3.22 0-5.85-2.67-5.85-6s2.63-6 5.85-6c1.83 0 3.05.78 3.75 1.45l2.55-2.47C16.98 3.7 14.73 3 12 3 6.92 3 3 6.92 3 12s3.92 9 9 9c5.2 0 8.65-3.65 8.65-8.8 0-.6-.05-1.05-.15-1.4z" />
            </svg>

            <span>Login with Google</span>
        </button>

    );
}
