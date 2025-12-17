import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-gray-900 dark:to-gray-800">
      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold mb-8 text-gray-900 dark:text-white">
          Welcome to <span className="text-indigo-600">AI Book</span>
        </h1>

        <p className="mt-3 text-2xl text-gray-600 dark:text-gray-300 max-w-2xl">
          Personalized learning content tailored to your background.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
          <Link href="/sign-up" className="px-8 py-3 rounded-full bg-indigo-600 text-white font-semibold text-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl flex items-center gap-2">
            Get Started <ArrowRight />
          </Link>
          <Link href="/sign-in" className="px-8 py-3 rounded-full bg-white text-indigo-600 font-semibold text-lg hover:bg-gray-50 transition-colors shadow-md hover:shadow-lg border border-indigo-100">
            Sign In
          </Link>
        </div>
      </main>
    </div>
  );
}
