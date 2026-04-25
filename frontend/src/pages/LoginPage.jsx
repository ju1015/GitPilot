import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginPage() {
    const navigate = useNavigate();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                // Check if user is already logged in via HttpOnly cookie
                const response = await axios.get("http://localhost:8000/api/auth/me", { withCredentials: true });
                console.log("User is already logged in:", response.data);
                navigate("/home", { state: response.data });
            } catch (error) {
                console.log("No active session, staying on login.", error.response?.status || error.message);
                console.log("error");
            }
        };

        checkAuth();
    }, [navigate]);

    const handleConnect = () => {
        const clientId = import.meta.env.VITE_GITHUB_CLIENT_ID;
        const redirectUri = "http://localhost:5173/auth/github/callback";
        const scope = "read:user user:email";
        window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&scope=${scope}&redirect_uri=${redirectUri}`;
    };

    return (
        <div 
            className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-[#0A0B1A]"
            style={{ 
                backgroundImage: `url('/bg.png')`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center',
                backgroundBlendMode: 'overlay'
            }}
        >
            {/* Dark gradient overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#0A0B1A]/90 z-0 pointer-events-none"></div>

            {/* Navbar */}
            <nav className="absolute top-0 w-full px-8 py-6 flex justify-between items-center z-10">
                <div className="flex items-center gap-2">
                    <svg className="w-8 h-8 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.44 2.5a.75.75 0 0 1 1.04.18l6.08 7.82a.75.75 0 0 1-.03 1L12.02 19.3a.75.75 0 0 1-1.04-.04l-6.1-7.83a.75.75 0 0 1 .03-1L12.44 2.5z" />
                    </svg>
                    <span className="text-white text-xl font-bold tracking-tight">GitPilot</span>
                </div>
                <button className="text-gray-300 hover:text-white transition-colors text-sm font-medium flex items-center gap-1 group">
                    Learn More <span className="text-lg group-hover:translate-x-1 transition-transform">›</span>
                </button>
            </nav>

            {/* Main Content */}
            <div className="z-10 flex flex-col items-center max-w-lg w-full px-4 mt-8">
                <h1 className="text-4xl md:text-[42px] font-bold text-white mb-3 text-center tracking-tight drop-shadow-lg">
                    Welcome to GitPilot!
                </h1>
                <p className="text-gray-300 text-lg md:text-[20px] mb-10 text-center drop-shadow-md font-light">
                    Connect your GitHub account to get started
                </p>

                <button 
                    onClick={handleConnect}
                    className="w-full sm:w-[380px] bg-[#1d4ed8] hover:bg-[#2563eb] text-white rounded-[12px] py-[15px] px-6 flex items-center justify-center gap-3 font-semibold text-[17px] transition-all duration-300 shadow-[0_4px_20px_rgba(29,78,216,0.5)] hover:shadow-[0_4px_25px_rgba(37,99,235,0.7)] hover:-translate-y-0.5"
                >
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53-.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.285 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    Connect to GitHub
                </button>

                <p className="text-gray-400 text-[14px] mt-4 mb-8 drop-shadow-md">
                    Secure authentication with your GitHub account
                </p>

                {/* Features Card - Glassmorphism */}
                <div className="w-full sm:w-[380px] bg-[#151724]/70 backdrop-blur-xl border border-white/5 rounded-[16px] py-6 px-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                    <ul className="space-y-[18px]">
                        {[
                            "Access your repositories",
                            "Manage branches & PRs",
                            "Collaborate effectively"
                        ].map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-4 text-gray-200">
                                <svg className="w-[18px] h-[18px] text-gray-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="font-normal text-[16px] tracking-wide">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Footer */}
            <footer className="absolute bottom-8 w-full z-10 flex justify-center">
                <div className="flex items-center gap-4 text-gray-400 text-[13px] font-normal">
                    <a href="#" className="hover:text-gray-200 transition-colors">Privacy Policy</a>
                    <span className="text-gray-600">|</span>
                    <a href="#" className="hover:text-gray-200 transition-colors">Terms of Service</a>
                </div>
            </footer>
        </div>
    );
}
