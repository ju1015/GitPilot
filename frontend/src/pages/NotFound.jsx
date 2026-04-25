import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="h-screen w-full flex flex-col items-center justify-center gap-4 text-white p-4 text-center">
            <h1 className="text-6xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                404
            </h1>
            <h2 className="text-2xl font-semibold">Page Not Found</h2>
            <p className="text-neutral-400 max-w-md">
                The route you are looking for doesn't exist or has been moved.
            </p>
            <Link
                to="/"
                className="mt-6 px-6 py-3 bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors border border-neutral-700"
            >
                Go back home
            </Link>
        </div>
    );
}
