import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import LoginPage from "./pages/LoginPage";
import Home from "./pages/Home";
import Repositories from "./pages/Repositories";
import Activity from "./pages/Activity";
import NotFound from "./pages/NotFound";
import AuthCallback from "./pages/AuthCallback";

import BranchManagement from "./pages/BranchManagement";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement: <NotFound />, // Catch-all for routing errors
        children: [
            {
                index: true,
                element: <LoginPage />,
            },
            {
                path: "auth/github/callback",
                element: <AuthCallback />,
            },
            {
                path: "home",
                element: <Home />,
            },
            {
                path: "repositories",
                element: <Repositories />,
            },
            {
                path: "branch-management", // Add the new route here
                element: <BranchManagement />,
            },
            {
                path: "activity",
                element: <Activity />,
            },
            // Example of how to add a new route:
            // {
            //   path: "about",
            //   element: <AboutPage />,
            // }
        ],
    },
    // Optionally, put the wildcard fallback below if errorElement above doesn't catch deep misses as needed
    {
        path: "*",
        element: <NotFound />
    }
]);
