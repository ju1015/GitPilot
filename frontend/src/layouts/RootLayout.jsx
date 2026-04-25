import { Outlet } from "react-router-dom";

export default function RootLayout() {
    return (
        <div className="min-h-screen w-full bg-black text-white">
            {/* Example: A global navigation bar could go here. */}
            {/* <nav className="p-4 border-b border-neutral-800">My App</nav> */}

            <main className="h-full w-full">
                {/* Child route pages will render here */}
                <Outlet />
            </main>
        </div>
    );
}
