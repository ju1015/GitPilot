import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

export default function AuthCallback() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState("Authenticating...");

    useEffect(() => {
        const code = searchParams.get("code");
        
        if (code) {
            console.log("GitHub Authorization Code Received:", code);
            setStatus("Exchanging code for token...");
            
            const authenticate = async () => {
                try {
                    // Send the code to your backend to exchange it for an access token
                    // Important: withCredentials ensures the browser saves the resulting cookie
                    const response = await axios.post("http://localhost:8000/api/auth/github", { code }, { withCredentials: true });
                    console.log("Response from your backend:", response.data);
                    
                    // You can access user data from response.data here
                    navigate("/home", { state: response.data });
                } catch (error) {
                    console.error("Backend Error exchanging code:", error.response || error);
                    setStatus("Authentication failed! Please check the console.");
                }
            };

            authenticate();
        } else {
            console.error("No code found in URL parameters");
            setStatus("No authorization code found in the URL.");
        }
    }, [searchParams, navigate]);

    return (
        <div className="h-screen w-full flex items-center justify-center bg-[#0A0B1A]">
            <div className="bg-[#151724]/70 backdrop-blur-xl border border-white/5 rounded-[16px] py-10 px-12 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col items-center gap-6">
                <svg className="w-12 h-12 text-blue-500 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                    <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <h2 className="text-xl text-white font-medium">{status}</h2>
                <p className="text-gray-400 text-sm max-w-[300px] text-center">
                    Please wait while we complete the authentication with GitHub. Open the Developer Console (F12) to see network requests.
                </p>
            </div>
        </div>
    );
}
