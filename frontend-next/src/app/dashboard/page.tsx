"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import Chatbot from "@/components/Chatbot";

export default function Dashboard() {
    const { data: session, isPending } = authClient.useSession();
    const router = useRouter();

    if (isPending) return <div className="flex h-screen items-center justify-center">Loading...</div>;

    if (!session) {
        // In a real app we might use middleware or layout protection
        // router.push("/sign-in");
        // return null; 
        // For demo/dev purposes, let's show a "Please sign in" message if redirect doesn't happen fast enough
        return (
            <div className="flex h-screen items-center justify-center flex-col gap-4">
                <p>Please sign in to view this page</p>
                <button onClick={() => router.push("/sign-in")} className="px-4 py-2 bg-indigo-600 text-white rounded-md">Sign In</button>
            </div>
        )
    }

    // Quick helper to access custom fields safely
    const customUser = session.user as any;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <header className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                        <p className="text-gray-500 dark:text-gray-400">Welcome, {session.user.name}</p>
                    </div>
                    <button
                        onClick={() => authClient.signOut({ onSuccess: () => router.push("/sign-in") })}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                        <LogOut size={16} /> Sign Out
                    </button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200">Your Profile</h2>
                        <div className="space-y-3">
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</label>
                                <p className="text-gray-900 dark:text-gray-300">{session.user.email}</p>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Software Background</label>
                                <p className="text-gray-900 dark:text-gray-300">{customUser.softwareBackground || "Not provided"}</p>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Hardware Background</label>
                                <p className="text-gray-900 dark:text-gray-300">{customUser.hardwareBackground || "Not provided"}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-xl shadow-lg text-white">
                        <h2 className="text-lg font-semibold mb-2">Recommended for You</h2>
                        <p className="opacity-90 mb-4">Based on your background in <strong>{customUser.softwareBackground}</strong>...</p>
                        <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                            <p>Resource Pack: Advanced AI Integration</p>
                        </div>
                    </div>
                </div>
            </div>
            <Chatbot />
        </div>
    );
}
